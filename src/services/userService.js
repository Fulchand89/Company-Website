import { executeQuery, ensureSchemaOnce, runWithSchema } from "@/lib/db";

/**
 * User Management Service for Hostinger MySQL Database
 * 
 * Features:
 * - Queries Hostinger MySQL database using mysql2/promise connection pool.
 * - Safely verifies users table using CREATE TABLE IF NOT EXISTS.
 * - Dynamically adapts to existing user tables without data loss.
 * - Supports full CRUD operations (Create, Read, Update, Delete) for admin/user accounts.
 */

const USERS_SCHEMA_KEY = "_usersSchemaChecked";

// Ensure users table and required columns exist
export async function ensureUsersSchema() {
  return ensureSchemaOnce(USERS_SCHEMA_KEY, async () => {
    // 1. Create table if missing
    await executeQuery(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_users_email (email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // 2. Safely add missing columns for pre-existing databases
    const cols = await executeQuery("SHOW COLUMNS FROM users");
    const existingColNames = cols.map((c) => c.Field.toLowerCase());

    if (!existingColNames.includes("password_hash")) {
      if (existingColNames.includes("password")) {
        await executeQuery("ALTER TABLE users CHANGE COLUMN password password_hash VARCHAR(255) NOT NULL");
      } else {
        await executeQuery("ALTER TABLE users ADD COLUMN password_hash VARCHAR(255) NOT NULL AFTER email");
      }
    }

    if (!existingColNames.includes("role")) {
      await executeQuery("ALTER TABLE users ADD COLUMN role VARCHAR(50) DEFAULT 'user' AFTER password_hash");
    }

    if (!existingColNames.includes("created_at")) {
      await executeQuery("ALTER TABLE users ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP AFTER role");
    }

    if (!existingColNames.includes("updated_at")) {
      await executeQuery("ALTER TABLE users ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP AFTER created_at");
    }

    if (!existingColNames.includes("reset_token")) {
      await executeQuery("ALTER TABLE users ADD COLUMN reset_token VARCHAR(255) DEFAULT NULL AFTER updated_at");
    }

    if (!existingColNames.includes("reset_token_expiry")) {
      await executeQuery("ALTER TABLE users ADD COLUMN reset_token_expiry DATETIME DEFAULT NULL AFTER reset_token");
    }
  });
}

function runWithUsersSchema(queryFn) {
  return runWithSchema(USERS_SCHEMA_KEY, ensureUsersSchema, queryFn);
}

export const userService = {
  // Get all users
  async getAllUsers() {
    return await runWithUsersSchema(() =>
      executeQuery(
        "SELECT id, name, email, role, created_at, updated_at FROM users ORDER BY created_at DESC"
      )
    );
  },

  // Get user by ID
  async getUserById(id) {
    const results = await runWithUsersSchema(() =>
      executeQuery(
        "SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = ?",
        [id]
      )
    );
    return results[0] || null;
  },

  // Get user by Email
  async getUserByEmail(email) {
    const cleanEmail = email.toLowerCase().trim();
    const results = await runWithUsersSchema(() =>
      executeQuery(
        "SELECT id, name, email, password_hash, role, reset_token, reset_token_expiry, created_at, updated_at FROM users WHERE email = ?",
        [cleanEmail]
      )
    );
    return results[0] || null;
  },

  // Get total count of users
  async getUserCount() {
    const results = await runWithUsersSchema(() =>
      executeQuery("SELECT COUNT(*) as count FROM users")
    );
    return Number(results[0]?.count || 0);
  },

  // Save password reset token for a user
  async saveResetToken(userId, token, expiryDate) {
    return await runWithUsersSchema(() =>
      executeQuery(
        "UPDATE users SET reset_token = ?, reset_token_expiry = ? WHERE id = ?",
        [token, expiryDate, userId]
      )
    );
  },

  // Find user by active reset token
  async getUserByResetToken(token) {
    const results = await runWithUsersSchema(() =>
      executeQuery(
        "SELECT id, name, email, password_hash, role, reset_token, reset_token_expiry FROM users WHERE reset_token = ? AND reset_token_expiry > NOW()",
        [token]
      )
    );
    return results[0] || null;
  },

  // Clear reset token after successful password reset
  async clearResetToken(userId) {
    return await runWithUsersSchema(() =>
      executeQuery(
        "UPDATE users SET reset_token = NULL, reset_token_expiry = NULL WHERE id = ?",
        [userId]
      )
    );
  },

  // Create new user (restricted to single admin user)
  async createUser({ name, email, passwordHash, role = "user" }) {
    const count = await this.getUserCount();
    if (count >= 1) {
      throw new Error("Only one administrator account is allowed in the system. Further user registration is restricted.");
    }
    const cleanEmail = email.toLowerCase().trim();
    const cleanName = name.trim();

    const result = await runWithUsersSchema(() =>
      executeQuery(
        "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
        [cleanName, cleanEmail, passwordHash, role]
      )
    );
    return { id: result.insertId, name: cleanName, email: cleanEmail, role };
  },

  // Update user
  async updateUser(id, { name, email, role }) {
    const cleanEmail = email ? email.toLowerCase().trim() : undefined;
    const cleanName = name ? name.trim() : undefined;

    await runWithUsersSchema(() =>
      executeQuery(
        "UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?",
        [cleanName, cleanEmail, role, id]
      )
    );
    return { id, name: cleanName, email: cleanEmail, role };
  },

  // Update user password
  async updatePassword(id, passwordHash) {
    return await runWithUsersSchema(() =>
      executeQuery(
        "UPDATE users SET password_hash = ?, reset_token = NULL, reset_token_expiry = NULL WHERE id = ?",
        [passwordHash, id]
      )
    );
  },

  // Delete user
  async deleteUser(id) {
    return await runWithUsersSchema(() =>
      executeQuery("DELETE FROM users WHERE id = ?", [id])
    );
  }
};
