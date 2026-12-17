import { executeQuery, ensureSchemaOnce, runWithSchema } from "@/lib/db";

/**
 * Job Service for Hostinger MySQL Database
 * 
 * Features:
 * - Uses mysql2/promise connection pool via executeQuery from @/lib/db.
 * - Safely verifies jobs table using CREATE TABLE IF NOT EXISTS.
 * - Preserves pre-existing job listings and schema structures.
 * - Supports full CRUD operations (Create, Read, Update, Delete) for career openings.
 */

const JOBS_SCHEMA_KEY = "_jobsSchemaChecked";

// Ensure jobs table exists dynamically
export async function ensureJobsSchema() {
  return ensureSchemaOnce(JOBS_SCHEMA_KEY, async () => {
    await executeQuery(`
      CREATE TABLE IF NOT EXISTS jobs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        department VARCHAR(100) NOT NULL,
        location VARCHAR(255) NOT NULL,
        type VARCHAR(50) NOT NULL,
        experience VARCHAR(50) NOT NULL,
        description TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_jobs_department (department),
        INDEX idx_jobs_location (location)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
  });
}

function runWithJobsSchema(queryFn) {
  return runWithSchema(JOBS_SCHEMA_KEY, ensureJobsSchema, queryFn);
}

export const jobService = {
  // Get all job listings
  async getAllJobs() {
    return await runWithJobsSchema(() =>
      executeQuery("SELECT * FROM jobs ORDER BY created_at DESC")
    );
  },

  // Get single job by ID
  async getJobById(id) {
    const results = await runWithJobsSchema(() =>
      executeQuery("SELECT * FROM jobs WHERE id = ?", [id])
    );
    return results[0] || null;
  },

  // Create a new job opening
  async createJob({ title, department, location, type, experience, description }) {
    const result = await runWithJobsSchema(() =>
      executeQuery(
        "INSERT INTO jobs (title, department, location, type, experience, description) VALUES (?, ?, ?, ?, ?, ?)",
        [title, department, location, type, experience, description]
      )
    );
    return { id: result.insertId, title, department, location, type, experience, description };
  },

  // Update a job opening
  async updateJob(id, { title, department, location, type, experience, description }) {
    await runWithJobsSchema(() =>
      executeQuery(
        "UPDATE jobs SET title = ?, department = ?, location = ?, type = ?, experience = ?, description = ? WHERE id = ?",
        [title, department, location, type, experience, description, id]
      )
    );
    return { id, title, department, location, type, experience, description };
  },

  // Get paginated jobs
  async getPaginatedJobs(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    const [countResult, data] = await runWithJobsSchema(() =>
      Promise.all([
        executeQuery("SELECT COUNT(*) as count FROM jobs"),
        executeQuery("SELECT * FROM jobs ORDER BY created_at DESC LIMIT ? OFFSET ?", [parseInt(limit, 10), parseInt(offset, 10)])
      ])
    );
    const total = countResult[0]?.count || 0;
    const totalPages = Math.ceil(total / limit);
    return { data: data || [], pagination: { total, page, limit, totalPages } };
  },

  // Delete a job listing
  async deleteJob(id) {
    return await runWithJobsSchema(() =>
      executeQuery("DELETE FROM jobs WHERE id = ?", [id])
    );
  }
};
