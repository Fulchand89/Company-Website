import { executeQuery, ensureSchemaOnce, runWithSchema } from "@/lib/db";

/**
 * Team Service for Hostinger MySQL Database
 * 
 * Features:
 * - Queries Hostinger MySQL database using mysql2/promise connection pool.
 * - Safely verifies team_members table using CREATE TABLE IF NOT EXISTS.
 * - Preserves pre-existing team member records and column configurations.
 * - Supports full CRUD operations (Create, Read, Update, Delete) for company team profiles.
 */

const TEAM_SCHEMA_KEY = "_teamSchemaChecked";

// Ensure database schema for team_members table
export async function ensureTeamSchema() {
  return ensureSchemaOnce(TEAM_SCHEMA_KEY, async () => {
    await executeQuery(`
      CREATE TABLE IF NOT EXISTS team_members (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        designation VARCHAR(255) NOT NULL,
        img VARCHAR(255) NOT NULL,
        bio TEXT DEFAULT NULL,
        social_links LONGTEXT DEFAULT NULL,
        display_order INT DEFAULT 0,
        featured TINYINT DEFAULT 0,
        status VARCHAR(50) DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        modified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_team_status (status),
        INDEX idx_team_display_order (display_order),
        INDEX idx_team_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // Ensure columns exist (for upgrades)
    const cols = await executeQuery("SHOW COLUMNS FROM team_members");
    const existingColNames = cols.map((c) => c.Field.toLowerCase());

    const columnsToEnsure = [
      { name: "bio", definition: "TEXT DEFAULT NULL" },
      { name: "social_links", definition: "LONGTEXT DEFAULT NULL" },
      { name: "display_order", definition: "INT DEFAULT 0" },
      { name: "featured", definition: "TINYINT DEFAULT 0" },
      { name: "status", definition: "VARCHAR(50) DEFAULT 'active'" },
    ];

    for (const col of columnsToEnsure) {
      if (!existingColNames.includes(col.name.toLowerCase())) {
        await executeQuery(`ALTER TABLE team_members ADD COLUMN ${col.name} ${col.definition}`);
      }
    }

  });
}

function runWithTeamSchema(queryFn) {
  return runWithSchema(TEAM_SCHEMA_KEY, ensureTeamSchema, queryFn);
}

export const teamService = {
  // Get all active team members (for public frontend)
  async getAllActiveTeamMembers() {
    return (
      (await runWithTeamSchema(() =>
        executeQuery(
          "SELECT * FROM team_members WHERE status = 'active' ORDER BY display_order ASC, created_at DESC"
        )
      )) || []
    );
  },

  // Get paginated team members for admin panel (includes inactive)
  async getPaginatedTeamMembersForAdmin({ search = "", status = "", page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;

    const whereClauses = [];
    const params = [];

    if (search) {
      whereClauses.push("(name LIKE ? OR designation LIKE ? OR bio LIKE ?)");
      const searchWildcard = `%${search}%`;
      params.push(searchWildcard, searchWildcard, searchWildcard);
    }

    if (status) {
      whereClauses.push("status = ?");
      params.push(status);
    }

    const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";
    const countQuery = `SELECT COUNT(*) as count FROM team_members ${whereSql}`;
    const dataQuery = `
      SELECT * FROM team_members 
      ${whereSql} 
      ORDER BY display_order ASC, created_at DESC 
      LIMIT ? OFFSET ?
    `;
    const dataParams = [...params, parseInt(limit, 10), parseInt(offset, 10)];

    const [countRows, data] = await runWithTeamSchema(() =>
      Promise.all([
        executeQuery(countQuery, params),
        executeQuery(dataQuery, dataParams),
      ])
    );

    const total = countRows[0]?.count || 0;
    const totalPages = Math.ceil(total / limit);

    return {
      data: data || [],
      pagination: {
        total,
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        totalPages,
      },
    };
  },

  // Get single team member by ID
  async getTeamMemberById(id) {
    const results = await runWithTeamSchema(() =>
      executeQuery("SELECT * FROM team_members WHERE id = ?", [id])
    );
    if (!results || results.length === 0) return null;
    return results[0];
  },

  // Create a new team member
  async createTeamMember(data) {
    const {
      name,
      designation,
      img,
      bio = "",
      social_links = null,
      display_order = 0,
      featured = 0,
      status = "active",
    } = data;

    const socialLinksJson = typeof social_links === "object" ? JSON.stringify(social_links) : social_links;

    const insertResult = await runWithTeamSchema(() =>
      executeQuery(
        `INSERT INTO team_members (name, designation, img, bio, social_links, display_order, featured, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          name,
          designation,
          img,
          bio,
          socialLinksJson,
          parseInt(display_order, 10) || 0,
          featured ? 1 : 0,
          status,
        ]
      )
    );

    return { id: insertResult.insertId, ...data };
  },

  // Update an existing team member
  async updateTeamMember(id, data) {
    const existing = await this.getTeamMemberById(id);
    if (!existing) throw new Error("Team member not found");

    const {
      name,
      designation,
      img,
      bio = "",
      social_links = null,
      display_order = 0,
      featured = 0,
      status = "active",
    } = data;

    const socialLinksJson = typeof social_links === "object" ? JSON.stringify(social_links) : social_links;

    await runWithTeamSchema(() =>
      executeQuery(
        `UPDATE team_members SET
          name = ?, designation = ?, img = ?, bio = ?, social_links = ?, display_order = ?, featured = ?, status = ?
        WHERE id = ?`,
        [
          name,
          designation,
          img,
          bio,
          socialLinksJson,
          parseInt(display_order, 10) || 0,
          featured ? 1 : 0,
          status,
          id,
        ]
      )
    );

    return { id, ...data };
  },

  // Delete a team member
  async deleteTeamMember(id) {
    return await runWithTeamSchema(() =>
      executeQuery("DELETE FROM team_members WHERE id = ?", [id])
    );
  },
};
