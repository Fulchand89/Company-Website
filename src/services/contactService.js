import { executeQuery, ensureSchemaOnce, runWithSchema } from "@/lib/db";

const CONTACTS_SCHEMA_KEY = "_contactsSchemaChecked";

/**
 * Automatically ensures that the 'contacts' table exists in Hostinger MySQL.
 * Uses CREATE TABLE IF NOT EXISTS to leave existing tables and data completely untouched.
 */
export async function ensureContactsSchema() {
  return ensureSchemaOnce(CONTACTS_SCHEMA_KEY, async () => {
    await executeQuery(`
      CREATE TABLE IF NOT EXISTS contacts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50) DEFAULT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_contacts_email (email),
        INDEX idx_contacts_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    const cols = await executeQuery("SHOW COLUMNS FROM contacts");
    const existingColNames = cols.map((c) => c.Field.toLowerCase());

    const columnsToEnsure = [
      { name: "service", definition: "VARCHAR(255) DEFAULT NULL" },
      { name: "details", definition: "TEXT DEFAULT NULL" },
      { name: "status", definition: "ENUM('New','In Review','Approved','Rejected','Completed') NOT NULL DEFAULT 'New'" },
      { name: "is_read", definition: "TINYINT(1) NOT NULL DEFAULT 0" },
      { name: "admin_notes", definition: "TEXT DEFAULT NULL" },
    ];

    for (const col of columnsToEnsure) {
      if (!existingColNames.includes(col.name.toLowerCase())) {
        await executeQuery(`ALTER TABLE contacts ADD COLUMN ${col.name} ${col.definition}`);
      }
    }
  });
}

function runWithContactsSchema(queryFn) {
  return runWithSchema(CONTACTS_SCHEMA_KEY, ensureContactsSchema, queryFn);
}

/**
 * Contact Service handling CRUD operations for contact submissions
 */
export const contactService = {
  // CREATE: Insert new contact form submission into MySQL
  async createContact({ name, email, phone, message, service, details }) {
    const result = await runWithContactsSchema(() =>
      executeQuery(
        "INSERT INTO contacts (name, email, phone, message, service, details, status, is_read) VALUES (?, ?, ?, ?, ?, ?, 'New', 0)",
        [name, email, phone || null, message, service || null, details || null]
      )
    );
    return { id: result.insertId, name, email, phone, message, service, details, status: "New", is_read: 0 };
  },

  // READ: Fetch all contact submissions sorted by creation date
  async getAllContacts() {
    return await runWithContactsSchema(() =>
      executeQuery("SELECT * FROM contacts ORDER BY created_at DESC")
    );
  },

  // READ: Get paginated contact submissions for admin management, with optional status filter
  async getPaginatedContacts(page = 1, limit = 10, status = null) {
    const offset = (page - 1) * limit;

    let countSql = "SELECT COUNT(*) as count FROM contacts";
    let dataSql = "SELECT * FROM contacts";
    const params = [];
    const countParams = [];

    if (status && status !== "All") {
      countSql += " WHERE status = ?";
      dataSql += " WHERE status = ?";
      countParams.push(status);
      params.push(status);
    }

    dataSql += " ORDER BY created_at DESC LIMIT ? OFFSET ?";
    params.push(parseInt(limit, 10), parseInt(offset, 10));

    const [countRows, data] = await runWithContactsSchema(() =>
      Promise.all([
        executeQuery(countSql, countParams),
        executeQuery(dataSql, params),
      ])
    );
    const total = countRows[0]?.count || 0;
    const totalPages = Math.ceil(total / limit);
    return { data, pagination: { total, page, limit, totalPages } };
  },

  // UPDATE: Update status and/or admin_notes for a contact
  async updateContact(id, { status, is_read, admin_notes }) {
    const fields = [];
    const values = [];

    if (status !== undefined) {
      fields.push("status = ?");
      values.push(status);
    }
    if (is_read !== undefined) {
      fields.push("is_read = ?");
      values.push(is_read ? 1 : 0);
    }
    if (admin_notes !== undefined) {
      fields.push("admin_notes = ?");
      values.push(admin_notes);
    }

    if (fields.length === 0) return null;

    values.push(id);
    return await runWithContactsSchema(() =>
      executeQuery(
        `UPDATE contacts SET ${fields.join(", ")} WHERE id = ?`,
        values
      )
    );
  },

  // DELETE: Remove contact submission by ID
  async deleteContact(id) {
    return await runWithContactsSchema(() =>
      executeQuery("DELETE FROM contacts WHERE id = ?", [id])
    );
  },
};
