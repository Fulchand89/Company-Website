import { executeQuery, ensureSchemaOnce, runWithSchema } from "@/lib/db";

const EVENTS_SCHEMA_KEY = "_eventsSchemaChecked";

export async function ensureEventSchema() {
  return ensureSchemaOnce(EVENTS_SCHEMA_KEY, async () => {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS events (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        img VARCHAR(500) NOT NULL,
        status VARCHAR(50) DEFAULT 'active',
        display_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `;
    await executeQuery(createTableQuery);

    const countResult = await executeQuery("SELECT COUNT(*) AS total FROM events");
    if (countResult[0]?.total === 0) {
      const defaultEvents = [
        ["Annual Tech Conference", "/assets/images/about/Event1.png", "active", 1],
        ["Office Hackathon & Brainstorming", "/assets/images/about/Event2.png", "active", 2],
        ["Team Building & Outing", "/assets/images/about/Event3.png", "active", 3],
        ["Interactive Workshops", "/assets/images/about/Event4.png", "active", 4],
        ["Celebrations & Culture", "/assets/images/about/Event5.png", "active", 5],
      ];
      for (const item of defaultEvents) {
        await executeQuery(
          "INSERT INTO events (title, img, status, display_order) VALUES (?, ?, ?, ?)",
          item
        );
      }
    }
  });
}

function runWithEventSchema(queryFn) {
  return runWithSchema(EVENTS_SCHEMA_KEY, ensureEventSchema, queryFn);
}

export const eventService = {
  async getAllEvents() {
    return await runWithEventSchema(() =>
      executeQuery(
        "SELECT * FROM events WHERE status = 'active' ORDER BY display_order ASC, created_at DESC"
      )
    );
  },

  async getPaginatedEvents(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    const [countRes, rows] = await runWithEventSchema(() =>
      Promise.all([
        executeQuery("SELECT COUNT(*) AS total FROM events"),
        executeQuery(
          "SELECT * FROM events ORDER BY display_order ASC, created_at DESC LIMIT ? OFFSET ?",
          [limit, offset]
        ),
      ])
    );

    const totalItems = countRes[0]?.total || 0;
    const totalPages = Math.ceil(totalItems / limit) || 1;

    return {
      data: rows,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems,
        limit,
      },
    };
  },

  async createEvent({ title, img, status = "active", display_order = 0 }) {
    const result = await runWithEventSchema(() =>
      executeQuery(
        "INSERT INTO events (title, img, status, display_order) VALUES (?, ?, ?, ?)",
        [title, img, status, display_order]
      )
    );
    return { id: result.insertId, title, img, status, display_order };
  },

  async updateEvent(id, { title, img, status, display_order }) {
    await runWithEventSchema(() =>
      executeQuery(
        "UPDATE events SET title = ?, img = ?, status = ?, display_order = ? WHERE id = ?",
        [title, img, status, display_order, id]
      )
    );
    return { id, title, img, status, display_order };
  },

  async deleteEvent(id) {
    await runWithEventSchema(() =>
      executeQuery("DELETE FROM events WHERE id = ?", [id])
    );
    return true;
  },
};
