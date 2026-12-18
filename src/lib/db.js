import mysql from "mysql2/promise";
import dns from "dns";

// Force Node.js DNS resolver to prefer IPv4 over IPv6 to prevent remote MySQL connection timeouts (ETIMEDOUT) on dual-stack hosts.
if (typeof dns.setDefaultResultOrder === "function") {
  dns.setDefaultResultOrder("ipv4first");
}

/**
 * Hostinger MySQL Database Connection Module
 * 
 * Features:
 * - Uses mysql2/promise for async/await database operations.
 * - Reuses a single connection pool across requests.
 * - Caches pool instance globally in development to prevent duplication during Next.js Hot Module Replacement (HMR).
 * - Reads all connection parameters strictly from process.env with Hostinger defaults.
 * - Supports local MySQL through environment overrides.
 * - Trims and cleans environment variable inputs.
 * - Provides connection logging (Host, Port, Database, User) without exposing password.
 * - Graceful error handling and query execution helper.
 */

// Global pool reference for development caching
let pool;

/**
 * Returns or initializes the singleton MySQL connection pool.
 * Uses environment variables configured in .env / .env.local with Hostinger defaults.
 */
export function getDbPool() {
  if (!pool) {
    const rawHost = process.env.DB_HOST || "srv1823.hstgr.io";
    const rawPort = process.env.DB_PORT || "3306";
    const rawDatabase = process.env.DB_NAME || "u879279162_gtwwebsite";
    const rawUser = process.env.DB_USER || "u879279162_gtwwebsite";
    const rawPassword = process.env.DB_PASSWORD || "Gtwwebsite@123";

    // Clean and trim environment values to prevent quotation or space issues
    const host = rawHost.trim().replace(/^['"]|['"]$/g, "");
    const port = parseInt(rawPort.toString().trim(), 10) || 3306;
    const database = rawDatabase.trim().replace(/^['"]|['"]$/g, "");
    const user = rawUser.trim().replace(/^['"]|['"]$/g, "");
    const password = (process.env.DB_PASSWORD ?? rawPassword).trim().replace(/^['"]|['"]$/g, "");

    // Configuration object for Hostinger MySQL connection pool (optimized for serverless & remote latency)
    const poolConfig = {
      host,
      port,
      database,
      user,
      password,
      waitForConnections: true,
      connectionLimit: 4, // Keep pool small for serverless lambda instances
      maxIdle: 4,
      idleTimeout: 30000,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 0,
      connectTimeout: 5000, // 5s connection timeout for remote databases
    };

    // Connection logging (Host, Port, Database, User) without exposing password
    console.log("[MySQL Pool] Initializing database connection pool:");
    console.log(`  - Host: ${poolConfig.host}`);
    console.log(`  - Port: ${poolConfig.port}`);
    console.log(`  - Database: ${poolConfig.database}`);
    console.log(`  - User: ${poolConfig.user}`);

    // Cache the pool globally across both production lambdas and dev HMR to reuse TCP connections
    if (!globalThis._mysqlPool) {
      globalThis._mysqlPool = mysql.createPool(poolConfig);
    }
    pool = globalThis._mysqlPool;
  }

  return pool;
}

function formatDbError(error) {
  const inner = Array.isArray(error?.errors) && error.errors.length > 0 ? error.errors[0] : null;
  const code = error?.code || inner?.code || "";
  const message =
    error?.message?.trim() ||
    inner?.message?.trim() ||
    (code ? `Database connection/query failed (${code})` : "Unknown database error");
  return {
    message,
    code,
    sqlState: error?.sqlState || "",
  };
}

function isConnectionError(error) {
  const connCodes = new Set([
    "ECONNREFUSED",
    "ETIMEDOUT",
    "ENOTFOUND",
    "EHOSTUNREACH",
    "ECONNRESET",
    "PROTOCOL_CONNECTION_LOST",
  ]);
  const code = error?.code || error?.errors?.[0]?.code;
  if (code && connCodes.has(code)) return true;
  if (Array.isArray(error?.errors) && error.errors.some((e) => connCodes.has(e?.code))) return true;
  return /timed out|ECONNREFUSED|ETIMEDOUT/i.test(error?.message || "");
}

/**
 * Reusable helper to execute SQL queries with parameter binding.
 * Includes a 5-second execution timeout guard so remote DB latency doesn't hang the website.
 * 
 * @param {string} query - The SQL query to execute with ? placeholders.
 * @param {Array} params - Array of parameters to safely bind to the query.
 * @param {number} timeoutMs - Max execution time before failing fast (default 5000ms).
 * @returns {Promise<any>} The results returned by the database query.
 */
export async function executeQuery(query, params = [], timeoutMs = 5000) {
  let timeout;
  try {
    const dbPool = getDbPool();
    
    // Execute query with timeout protection for remote latency
    const queryPromise = dbPool.query(query, params).then(([results]) => results);
    const timeoutPromise = new Promise((_, reject) => {
      timeout = setTimeout(() => reject(new Error(`Database query timed out after ${timeoutMs}ms`)), timeoutMs);
    });

    return await Promise.race([queryPromise, timeoutPromise]);
  } catch (error) {
    const details = formatDbError(error);
    const label = details.code ? `[${details.code}] ${details.message}` : details.message;

    // Connection drops and lazy schema auto-migrations recover via upstream fallbacks/retries;
    // keep them at warn level so dev server fallbacks don't trigger blocking error overlays.
    if (isMissingSchemaError(error) || isConnectionError(error)) {
      console.warn(`Database Query Notice (${label})`);
    } else {
      console.error(`Database Query Execution Error (${label}):`, {
        ...details,
        query,
      });
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Verification helper to test connection status to Hostinger MySQL.
 * 
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export async function testDbConnection() {
  try {
    const dbPool = getDbPool();
    const connection = await dbPool.getConnection();
    await connection.ping();
    connection.release();
    return { success: true, message: "MySQL database connection established successfully." };
  } catch (error) {
    const details = formatDbError(error);
    console.warn("Database Connection Test Failed:", details.message);
    return { success: false, message: details.message };
  }
}

/**
 * Returns true when a MySQL error indicates a missing table or column.
 */
export function isMissingSchemaError(err) {
  return (
    err?.code === "ER_NO_SUCH_TABLE" ||
    err?.errno === 1146 ||
    err?.code === "ER_BAD_FIELD_ERROR" ||
    err?.errno === 1054
  );
}

/**
 * Deduplicates and caches schema verification across HMR reloads on globalThis.
 */
export async function ensureSchemaOnce(schemaKey, ensureBodyFn) {
  if (globalThis[schemaKey]) return true;
  const promiseKey = `${schemaKey}Promise`;
  if (globalThis[promiseKey]) return globalThis[promiseKey];

  globalThis[promiseKey] = (async () => {
    try {
      await ensureBodyFn();
      globalThis[schemaKey] = true;
      return true;
    } catch (err) {
      const details = formatDbError(err);
      console.warn(`Schema verification skipped for ${schemaKey}:`, details.code || details.message);
      return false;
    } finally {
      globalThis[promiseKey] = null;
    }
  })();

  return globalThis[promiseKey];
}

/**
 * Executes a query directly and lazily runs ensureSchemaFn only when
 * MySQL reports a missing table or column.
 */
export async function runWithSchema(schemaKey, ensureSchemaFn, queryFn) {
  try {
    return await queryFn();
  } catch (err) {
    if (!isMissingSchemaError(err)) throw err;
    globalThis[schemaKey] = false;
    await ensureSchemaFn();
    if (!globalThis[schemaKey]) throw err;
    return await queryFn();
  }
}
