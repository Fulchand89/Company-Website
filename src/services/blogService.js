import { executeQuery, ensureSchemaOnce, runWithSchema } from "@/lib/db";

/**
 * Blog Service for Hostinger MySQL Database
 * 
 * Features:
 * - Uses mysql2/promise reusable connection pool via executeQuery from @/lib/db.
 * - Safely auto-verifies blogs, tags, and blog_tags tables using CREATE TABLE IF NOT EXISTS.
 * - Preserves pre-existing tables and content without deleting or modifying current schema.
 * - Supports complete CRUD operations (Create, Read, Update, Delete) for blog articles and SEO metadata.
 */

// Helper to slugify a string for clean SEO URLs
export function slugify(text) {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars
    .replace(/\-\-+/g, "-") // Replace multiple - with single -
    .replace(/^-+/, "") // Trim - from start
    .replace(/-+$/, ""); // Trim - from end
}

export const CORE_UPDATE_2025_HTML = `
<h2>Key Changes in the 2025 Core Update</h2>

<div class="blog-table-wrapper">
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Key Changes &amp; Highlights</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>Higher weight on user intent matching</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Stronger emphasis on E-E-A-T (Experience, Expertise, Authoritativeness, Trust)</td>
      </tr>
      <tr>
        <td>3</td>
        <td>AI-generated content under stricter quality checks</td>
      </tr>
      <tr>
        <td>4</td>
        <td>Faster-loading, mobile-first websites ranking higher</td>
      </tr>
      <tr>
        <td>5</td>
        <td>Increased penalties for spammy backlinks and keyword stuffing</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>What This Means for Businesses</h2>
<p>Businesses need to go beyond keywords and focus on solving user problems. Optimizing for search experience, not just search engines, is key. Websites that deliver clear, authoritative, and fast experiences will benefit most.</p>

<blockquote>
  <h4>Pro Tip</h4>
  <p>Think of SEO in 2025 as human-first, AI-assisted. Write for people, optimize for Google.</p>
</blockquote>

<h2>How to Adapt</h2>
<p>To stay ahead, brands should:</p>

<div class="blog-table-wrapper">
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Action Steps to Adapt</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>Publish long-form, authoritative content</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Ensure mobile speed &amp; Core Web Vitals are optimized</td>
      </tr>
      <tr>
        <td>3</td>
        <td>Invest in high-quality backlinks instead of quantity</td>
      </tr>
      <tr>
        <td>4</td>
        <td>Leverage structured data &amp; schema markup</td>
      </tr>
    </tbody>
  </table>
</div>`;

export function inject2025CoreUpdateIfNeeded(contentHtml) {
  if (!contentHtml) return CORE_UPDATE_2025_HTML;
  if (contentHtml.includes("Key Changes in the 2025 Core Update") && contentHtml.includes("blog-table-wrapper")) {
    return contentHtml;
  }
  // Replace old version if present
  if (contentHtml.includes("Key Changes in the 2025 Core Update")) {
    return contentHtml.replace(/<h2[^>]*>Key Changes in the 2025 Core Update<\/h2>[\s\S]*?(?=<h2|$)/i, CORE_UPDATE_2025_HTML + "\n");
  }
  const firstParagraphEndIndex = contentHtml.indexOf("</p>");
  if (firstParagraphEndIndex !== -1) {
    const insertPos = firstParagraphEndIndex + 4;
    return contentHtml.slice(0, insertPos) + "\n" + CORE_UPDATE_2025_HTML + "\n" + contentHtml.slice(insertPos);
  }
  return contentHtml + "\n" + CORE_UPDATE_2025_HTML;
}

const BLOGS_SCHEMA_KEY = "_blogsSchemaChecked";

// Ensure database schema matches target requirements dynamically without overwriting existing data
export function ensureSchema() {
  return ensureSchemaOnce(BLOGS_SCHEMA_KEY, initializeSchema);
}

export function runWithBlogSchema(queryFn) {
  return runWithSchema(BLOGS_SCHEMA_KEY, ensureSchema, queryFn);
}

async function initializeSchema() {
  // 1. Ensure blogs table exists
  await executeQuery(`
    CREATE TABLE IF NOT EXISTS blogs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(255) NOT NULL UNIQUE,
      title VARCHAR(255) NOT NULL,
      excerpt TEXT DEFAULT NULL,
      content LONGTEXT NOT NULL,
      category VARCHAR(100) NOT NULL,
      img VARCHAR(255) NOT NULL,
      img_alt VARCHAR(255) DEFAULT NULL,
      author VARCHAR(255) DEFAULT 'Gupta Tech Web',
      status VARCHAR(50) DEFAULT 'draft',
      seo_title VARCHAR(255) DEFAULT NULL,
      seo_description TEXT DEFAULT NULL,
      seo_keywords TEXT DEFAULT NULL,
      robots VARCHAR(100) DEFAULT 'index, follow',
      canonical_url VARCHAR(255) DEFAULT NULL,
      focus_keyword VARCHAR(255) DEFAULT NULL,
      og_title VARCHAR(255) DEFAULT NULL,
      og_description TEXT DEFAULT NULL,
      og_image VARCHAR(255) DEFAULT NULL,
      og_url VARCHAR(255) DEFAULT NULL,
      og_type VARCHAR(100) DEFAULT 'article',
      twitter_card VARCHAR(100) DEFAULT 'summary_large_image',
      twitter_title VARCHAR(255) DEFAULT NULL,
      twitter_description TEXT DEFAULT NULL,
      twitter_image VARCHAR(255) DEFAULT NULL,
      published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      modified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_blogs_slug (slug),
      INDEX idx_blogs_category (category),
      INDEX idx_blogs_status (status),
      INDEX idx_blogs_published_at (published_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // 2. Ensure tags table exists
  await executeQuery(`
    CREATE TABLE IF NOT EXISTS tags (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL UNIQUE,
      slug VARCHAR(100) NOT NULL UNIQUE,
      INDEX idx_tags_slug (slug)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // 3. Ensure blog_tags junction table exists
  await executeQuery(`
    CREATE TABLE IF NOT EXISTS blog_tags (
      blog_id INT NOT NULL,
      tag_id INT NOT NULL,
      PRIMARY KEY (blog_id, tag_id),
      CONSTRAINT fk_blog_tags_blog FOREIGN KEY (blog_id) REFERENCES blogs(id) ON DELETE CASCADE ON UPDATE CASCADE,
      CONSTRAINT fk_blog_tags_tag FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE ON UPDATE CASCADE,
      INDEX idx_blog_tags_tag (tag_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  const cols = await executeQuery("SHOW COLUMNS FROM blogs");
  const existingColNames = cols.map((c) => c.Field.toLowerCase());

  const columnsToEnsure = [
    { name: "status", definition: "VARCHAR(50) DEFAULT 'draft'" },
    { name: "canonical_url", definition: "VARCHAR(255) DEFAULT NULL" },
    { name: "focus_keyword", definition: "VARCHAR(255) DEFAULT NULL" },
    { name: "og_title", definition: "VARCHAR(255) DEFAULT NULL" },
    { name: "og_description", definition: "TEXT DEFAULT NULL" },
    { name: "og_image", definition: "VARCHAR(255) DEFAULT NULL" },
    { name: "og_url", definition: "VARCHAR(255) DEFAULT NULL" },
    { name: "og_type", definition: "VARCHAR(100) DEFAULT 'article'" },
    { name: "twitter_card", definition: "VARCHAR(100) DEFAULT 'summary_large_image'" },
    { name: "twitter_title", definition: "VARCHAR(255) DEFAULT NULL" },
    { name: "twitter_description", definition: "TEXT DEFAULT NULL" },
    { name: "twitter_image", definition: "VARCHAR(255) DEFAULT NULL" }
  ];

  for (const col of columnsToEnsure) {
    if (!existingColNames.includes(col.name.toLowerCase())) {
      await executeQuery(`ALTER TABLE blogs ADD COLUMN ${col.name} ${col.definition}`);
    }
  }

  const seoKeywordsCol = cols.find((c) => c.Field.toLowerCase() === "seo_keywords");
  if (seoKeywordsCol && /^varchar\(/i.test(seoKeywordsCol.Type || "")) {
    await executeQuery("ALTER TABLE blogs MODIFY COLUMN seo_keywords TEXT DEFAULT NULL");
  }

  // Set existing seed blogs to 'published' so they show on the frontend listing immediately
  await executeQuery("UPDATE blogs SET status = 'published' WHERE status IS NULL OR status = ''");
}

export const blogService = {
  // Generate unique slug
  async getUniqueSlug(title, excludeId = null) {
    let baseSlug = slugify(title);
    if (!baseSlug) baseSlug = "blog-post";

    let slug = baseSlug;
    let counter = 1;
    while (true) {
      let query = "SELECT id FROM blogs WHERE slug = ?";
      let params = [slug];
      if (excludeId !== null) {
        query = "SELECT id FROM blogs WHERE slug = ? AND id != ?";
        params = [slug, excludeId];
      }
      const results = await executeQuery(query, params);
      if (!results || results.length === 0) {
        return slug;
      }
      slug = `${baseSlug}-${counter}`;
      counter++;
    }
  },

  // Get paginated blogs for admin panel (includes drafts)
  async getPaginatedBlogsForAdmin({ search = "", category = "", status = "", page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;

    const whereClauses = [];
    const params = [];

    if (search) {
      whereClauses.push("(title LIKE ? OR excerpt LIKE ? OR content LIKE ?)");
      const searchWildcard = `%${search}%`;
      params.push(searchWildcard, searchWildcard, searchWildcard);
    }

    if (category) {
      whereClauses.push("category = ?");
      params.push(category);
    }

    if (status) {
      whereClauses.push("status = ?");
      params.push(status);
    }

    const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";
    const countQuery = `SELECT COUNT(*) as count FROM blogs ${whereSql}`;
    const dataQuery = `
      SELECT * FROM blogs 
      ${whereSql} 
      ORDER BY published_at DESC 
      LIMIT ? OFFSET ?
    `;
    const dataParams = [...params, parseInt(limit, 10), parseInt(offset, 10)];

    const [countRows, data] = await runWithBlogSchema(() =>
      Promise.all([
        executeQuery(countQuery, params),
        executeQuery(dataQuery, dataParams),
      ])
    );
    const total = countRows[0]?.count || 0;

    // Fetch and attach tags to each blog
    if (data.length > 0) {
      const blogIds = data.map((b) => b.id);
      const tagsQuery = `
        SELECT bt.blog_id, t.id, t.name, t.slug 
        FROM blog_tags bt 
        JOIN tags t ON bt.tag_id = t.id 
        WHERE bt.blog_id IN (${blogIds.map(() => "?").join(",")})
      `;
      const tagsResults = await runWithBlogSchema(() => executeQuery(tagsQuery, blogIds));

      data.forEach((blog) => {
        blog.tags = tagsResults
          .filter((t) => t.blog_id === blog.id)
          .map((t) => ({ id: t.id, name: t.name, slug: t.slug }));
      });
    }

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages
      }
    };
  },

  // Get single blog by ID
  async getBlogById(id) {
    const results = await runWithBlogSchema(() =>
      executeQuery("SELECT * FROM blogs WHERE id = ?", [id])
    );
    if (!results || results.length === 0) return null;

    const blog = results[0];

    // Fetch tags
    const tags = await runWithBlogSchema(() =>
      executeQuery(
        `SELECT t.id, t.name, t.slug 
         FROM tags t 
         JOIN blog_tags bt ON t.id = bt.tag_id 
         WHERE bt.blog_id = ?`,
        [blog.id]
      )
    );
    blog.tags = tags || [];

    return blog;
  },

  // Create a new blog
  async createBlog(blogData) {
    return await runWithBlogSchema(async () => {
      const {
        title,
        slug,
        excerpt,
        content,
        category,
        img,
        img_alt,
        author = "Gupta Tech Web",
        status = "draft",
        published_at,
        // SEO Fields
        seo_title,
        seo_description,
        seo_keywords,
        robots = "index, follow",
        canonical_url,
        focus_keyword,
        // OG Fields
        og_title,
        og_description,
        og_image,
        og_url,
        og_type = "article",
        // Twitter Fields
        twitter_card = "summary_large_image",
        twitter_title,
        twitter_description,
        twitter_image,
        // Tags
        tags = []
      } = blogData;

      // Resolve unique slug
      const finalSlug = slug ? await this.getUniqueSlug(slug) : await this.getUniqueSlug(title);
      const finalPublishedAt = published_at ? new Date(published_at) : new Date();

      const insertResult = await executeQuery(
        `INSERT INTO blogs (
          title, slug, excerpt, content, category, img, img_alt, author, status, published_at,
          seo_title, seo_description, seo_keywords, robots, canonical_url, focus_keyword,
          og_title, og_description, og_image, og_url, og_type,
          twitter_card, twitter_title, twitter_description, twitter_image
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          title, finalSlug, excerpt, content, category, img, img_alt, author, status, finalPublishedAt,
          seo_title, seo_description, seo_keywords, robots, canonical_url, focus_keyword,
          og_title, og_description, og_image, og_url, og_type,
          twitter_card, twitter_title, twitter_description, twitter_image
        ]
      );

      const blogId = insertResult.insertId;

      // Map tags
      if (tags && tags.length > 0) {
        await this.associateTags(blogId, tags);
      }

      return { id: blogId, slug: finalSlug, ...blogData };
    });
  },

  // Update an existing blog
  async updateBlog(id, blogData) {
    return await runWithBlogSchema(async () => {
      const {
        title,
        slug,
        excerpt,
        content,
        category,
        img,
        img_alt,
        author = "Gupta Tech Web",
        status = "draft",
        published_at,
        // SEO Fields
        seo_title,
        seo_description,
        seo_keywords,
        robots = "index, follow",
        canonical_url,
        focus_keyword,
        // OG Fields
        og_title,
        og_description,
        og_image,
        og_url,
        og_type = "article",
        // Twitter Fields
        twitter_card = "summary_large_image",
        twitter_title,
        twitter_description,
        twitter_image,
        // Tags
        tags = []
      } = blogData;

      // Resolve unique slug if slug was edited or provided, else keep existing
      const existing = await this.getBlogById(id);
      if (!existing) throw new Error("Blog not found");

      let finalSlug = existing.slug;
      if (slug && slug !== existing.slug) {
        finalSlug = await this.getUniqueSlug(slug, id);
      } else if (title && title !== existing.title && !slug) {
        finalSlug = await this.getUniqueSlug(title, id);
      }

      const finalPublishedAt = published_at ? new Date(published_at) : existing.published_at;

      await executeQuery(
        `UPDATE blogs SET
          title = ?, slug = ?, excerpt = ?, content = ?, category = ?, img = ?, img_alt = ?, author = ?, status = ?, published_at = ?,
          seo_title = ?, seo_description = ?, seo_keywords = ?, robots = ?, canonical_url = ?, focus_keyword = ?,
          og_title = ?, og_description = ?, og_image = ?, og_url = ?, og_type = ?,
          twitter_card = ?, twitter_title = ?, twitter_description = ?, twitter_image = ?
        WHERE id = ?`,
        [
          title, finalSlug, excerpt, content, category, img, img_alt, author, status, finalPublishedAt,
          seo_title, seo_description, seo_keywords, robots, canonical_url, focus_keyword,
          og_title, og_description, og_image, og_url, og_type,
          twitter_card, twitter_title, twitter_description, twitter_image,
          id
        ]
      );

      // Update tags
      await executeQuery("DELETE FROM blog_tags WHERE blog_id = ?", [id]);
      if (tags && tags.length > 0) {
        await this.associateTags(id, tags);
      }

      return { id, slug: finalSlug, ...blogData };
    });
  },

  // Delete a blog
  async deleteBlog(id) {
    return await runWithBlogSchema(async () => {
      const numericId = Number(id);
      const targetId = Number.isInteger(numericId) && numericId > 0 ? numericId : id;

      const rows = await executeQuery("SELECT id, slug FROM blogs WHERE id = ? LIMIT 1", [targetId]);
      if (!rows || rows.length === 0) {
        return { deleted: false, slug: null };
      }

      // Delete relations first just in case FK cascade isn't present on legacy tables
      await executeQuery("DELETE FROM blog_tags WHERE blog_id = ?", [targetId]);
      const deleteResult = await executeQuery("DELETE FROM blogs WHERE id = ?", [targetId]);
      return {
        deleted: (deleteResult?.affectedRows || 0) > 0,
        slug: rows[0].slug || null,
      };
    });
  },

  // Helper to map and insert tags dynamically
  async associateTags(blogId, tagNames) {
    for (let name of tagNames) {
      name = name.trim();
      if (!name) continue;

      const slug = slugify(name);

      // Check if tag exists
      let tagId;
      const tagResults = await executeQuery("SELECT id FROM tags WHERE slug = ? OR name = ?", [slug, name]);
      if (tagResults && tagResults.length > 0) {
        tagId = tagResults[0].id;
      } else {
        const insertTagResult = await executeQuery("INSERT INTO tags (name, slug) VALUES (?, ?)", [name, slug]);
        tagId = insertTagResult.insertId;
      }

      // Link tag to blog
      await executeQuery("INSERT IGNORE INTO blog_tags (blog_id, tag_id) VALUES (?, ?)", [blogId, tagId]);
    }
  },

  // Get distinct list of categories currently used (combines standard + dynamic DB categories)
  async getAllCategories() {
    try {
      const results = await runWithBlogSchema(() =>
        executeQuery(
          "SELECT DISTINCT category FROM blogs WHERE category IS NOT NULL AND category != '' ORDER BY category ASC"
        )
      );
      const dbCategories = (results || []).map((r) => r.category);
      // Always ensure these required categories are available
      const requiredCategories = ["Branding", "Social", "Growth"];
      const merged = Array.from(new Set([...dbCategories, ...requiredCategories]));
      return merged.sort();
    } catch (err) {
      console.error("[blogService] getAllCategories error:", err);
      return ["Branding", "Social", "Growth"];
    }
  },

  /**
   * Returns distinct categories that currently have at least one published blog post.
   * @returns {Promise<string[]>}
   */
  async getPublishedCategories() {
    try {
      const results = await runWithBlogSchema(() =>
        executeQuery(
          "SELECT MIN(TRIM(category)) AS category FROM blogs WHERE status = 'published' AND category IS NOT NULL AND TRIM(category) != '' GROUP BY LOWER(TRIM(category)) ORDER BY category ASC"
        )
      );
      return (results || []).map((r) => r.category).filter(Boolean);
    } catch (err) {
      console.error("[blogService] getPublishedCategories error:", err);
      return [];
    }
  },

  // Get all existing tags
  async getAllTags() {
    return await runWithBlogSchema(() =>
      executeQuery("SELECT * FROM tags ORDER BY name ASC")
    );
  }
};
