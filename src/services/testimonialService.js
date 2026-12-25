import { executeQuery, ensureSchemaOnce, runWithSchema } from "@/lib/db";

/**
 * Testimonial Service for Hostinger MySQL Database
 * 
 * Features:
 * - Executes queries through mysql2/promise single connection pool.
 * - Safely verifies testimonials table using CREATE TABLE IF NOT EXISTS.
 * - Automatically preserves existing table structures and records.
 * - Supports full CRUD operations (Create, Read, Update, Delete) for client reviews.
 */

const TESTIMONIALS_SCHEMA_KEY = "_testimonialsSchemaChecked";

// Default initial seed testimonials if table is empty
const SEED_TESTIMONIALS = [
  {
    img: "/assets/images/hero/client-img1.png",
    name: "David Henderson",
    project: "E-Commerce Replatforming",
    text: "Gupta Tech Web transformed our online store. The new architecture is blazingly fast, and we saw a 40% increase in conversions within the first month. Highly recommended team!",
    rating: 5,
    status: "published",
  },
  {
    img: "/assets/images/hero/client-img2.png",
    name: "Michael Chang",
    project: "Logistics Dashboard",
    text: "Our supply chain operations were completely modernized. Gupta Tech Web engineered a custom dashboard that gives us real-time insights, saving us countless hours of manual work.",
    rating: 5,
    status: "published",
  },
  {
    img: "/assets/images/hero/client-img3.png",
    name: "Sarah Collins",
    project: "Healthcare CRM App",
    text: "They delivered our mobile application ahead of schedule. The team was incredibly responsive, and their attention to UI/UX details made the app extremely intuitive for our medical staff.",
    rating: 5,
    status: "published",
  },
  {
    img: "/assets/images/hero/client-img1.png",
    name: "Emma Robertson",
    project: "SEO & Digital Strategy",
    text: "Their digital marketing expertise is unmatched. Our organic traffic doubled in just 6 months, and the quality of leads has improved significantly. A fantastic partner for growth.",
    rating: 5,
    status: "published",
  },
  {
    img: "/assets/images/hero/client-img2.png",
    name: "James O'Connor",
    project: "Fintech Web App",
    text: "Security and compliance were our top priorities, and Gupta Tech Web delivered perfectly. Their backend engineering is world-class, ensuring our transactions are safe and lightning fast.",
    rating: 5,
    status: "published",
  },
  {
    img: "/assets/images/hero/client-img3.png",
    name: "Linda Martinez",
    project: "Brand Identity & UX",
    text: "The UI/UX team completely overhauled our legacy application. The fresh, modern interface has dramatically increased our user retention and simplified the onboarding process.",
    rating: 5,
    status: "published",
  },
];

// Ensure database schema for testimonials table
export async function ensureTestimonialSchema() {
  return ensureSchemaOnce(TESTIMONIALS_SCHEMA_KEY, async () => {
    await executeQuery(`
      CREATE TABLE IF NOT EXISTS testimonials (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        project VARCHAR(255) NOT NULL,
        text TEXT NOT NULL,
        img VARCHAR(255) NOT NULL,
        rating INT DEFAULT 5,
        status VARCHAR(50) DEFAULT 'draft',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        modified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_testimonials_status (status),
        INDEX idx_testimonials_created_at (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    // Ensure columns exist (for upgrades)
    const cols = await executeQuery("SHOW COLUMNS FROM testimonials");
    const existingColNames = cols.map((c) => c.Field.toLowerCase());

    const columnsToEnsure = [
      { name: "rating", definition: "INT DEFAULT 5" },
      { name: "status", definition: "VARCHAR(50) DEFAULT 'draft'" },
    ];

    for (const col of columnsToEnsure) {
      if (!existingColNames.includes(col.name.toLowerCase())) {
        await executeQuery(`ALTER TABLE testimonials ADD COLUMN ${col.name} ${col.definition}`);
      }
    }

    // Set existing seed testimonials to 'published' so they show on the frontend immediately
    await executeQuery("UPDATE testimonials SET status = 'published' WHERE status IS NULL OR status = ''");

    // Auto-seed initial data if table is empty
    const [countResult] = await executeQuery("SELECT COUNT(*) as count FROM testimonials");
    if (countResult?.count === 0) {
      for (const item of SEED_TESTIMONIALS) {
        await executeQuery(
          `INSERT INTO testimonials (name, project, text, img, rating, status) VALUES (?, ?, ?, ?, ?, ?)`,
          [item.name, item.project, item.text, item.img, item.rating, item.status]
        );
      }
    }
  });
}

function runWithTestimonialSchema(queryFn) {
  return runWithSchema(TESTIMONIALS_SCHEMA_KEY, ensureTestimonialSchema, queryFn);
}

export const testimonialService = {
  // Get published testimonials (for public frontend) with optional pagination
  async getAllPublishedTestimonials({ page = 1, limit = 10 } = {}) {
    const isShowAll = String(limit ?? "").trim().toLowerCase() === "all";
    const parsedLimit = Number.parseInt(limit, 10);
    const numericLimit = Number.isSafeInteger(parsedLimit) && parsedLimit > 0 ? parsedLimit : 10;
    const parsedPage = Number.parseInt(page, 10);
    const requestedPage = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

    const countResult = await runWithTestimonialSchema(() =>
      executeQuery("SELECT COUNT(*) as count FROM testimonials WHERE status = 'published'")
    );

    const total = Number(countResult[0]?.count || 0);
    const totalPages = isShowAll ? 1 : Math.max(1, Math.ceil(total / numericLimit));
    const safePage = isShowAll ? 1 : Math.min(requestedPage, totalPages);
    const offset = isShowAll ? 0 : (safePage - 1) * numericLimit;

    const data = await runWithTestimonialSchema(() =>
      isShowAll
        ? executeQuery(
            "SELECT * FROM testimonials WHERE status = 'published' ORDER BY created_at DESC, id DESC"
          )
        : executeQuery(
            "SELECT * FROM testimonials WHERE status = 'published' ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?",
            [numericLimit, offset]
          )
    );

    return {
      data: data || [],
      pagination: {
        total,
        page: safePage,
        limit: isShowAll ? "all" : numericLimit,
        totalPages
      }
    };
  },

  // Get paginated testimonials for admin panel (includes drafts)
  async getPaginatedTestimonialsForAdmin({ search = "", status = "", page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;

    const whereClauses = [];
    const params = [];

    if (search) {
      whereClauses.push("(name LIKE ? OR project LIKE ? OR text LIKE ?)");
      const searchWildcard = `%${search}%`;
      params.push(searchWildcard, searchWildcard, searchWildcard);
    }

    if (status) {
      whereClauses.push("status = ?");
      params.push(status);
    }

    const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";
    const countQuery = `SELECT COUNT(*) as count FROM testimonials ${whereSql}`;
    const dataQuery = `
      SELECT * FROM testimonials 
      ${whereSql} 
      ORDER BY created_at DESC 
      LIMIT ? OFFSET ?
    `;
    const dataParams = [...params, parseInt(limit, 10), parseInt(offset, 10)];

    const [countRows, data] = await runWithTestimonialSchema(() =>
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
        totalPages
      }
    };
  },

  // Get single testimonial by ID
  async getTestimonialById(id) {
    const results = await runWithTestimonialSchema(() =>
      executeQuery("SELECT * FROM testimonials WHERE id = ?", [id])
    );
    if (!results || results.length === 0) return null;
    return results[0];
  },

  // Create a new testimonial
  async createTestimonial(data) {
    const {
      name,
      project,
      text,
      img,
      rating = 5,
      status = "draft",
    } = data;

    const insertResult = await runWithTestimonialSchema(() =>
      executeQuery(
        `INSERT INTO testimonials (name, project, text, img, rating, status)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [name, project, text, img, parseInt(rating, 10) || 5, status]
      )
    );

    return { id: insertResult.insertId, ...data };
  },

  // Update an existing testimonial
  async updateTestimonial(id, data) {
    const existing = await this.getTestimonialById(id);
    if (!existing) throw new Error("Testimonial not found");

    const {
      name,
      project,
      text,
      img,
      rating = 5,
      status = "draft",
    } = data;

    await runWithTestimonialSchema(() =>
      executeQuery(
        `UPDATE testimonials SET
          name = ?, project = ?, text = ?, img = ?, rating = ?, status = ?
        WHERE id = ?`,
        [name, project, text, img, parseInt(rating, 10) || 5, status, id]
      )
    );

    return { id, ...data };
  },

  // Delete a testimonial
  async deleteTestimonial(id) {
    return await runWithTestimonialSchema(() =>
      executeQuery("DELETE FROM testimonials WHERE id = ?", [id])
    );
  },
};

export async function getPublicTestimonials(page, limit) {
  const { data, pagination } = await testimonialService.getAllPublishedTestimonials({ page, limit });
  return {
    data: data.map(({ id, name, project, text, img, rating }) => ({
      id, name, project, text, img, rating: rating || 5,
    })),
    pagination,
  };
}
