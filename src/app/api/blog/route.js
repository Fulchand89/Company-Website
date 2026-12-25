import { NextResponse } from "next/server";
import { executeQuery } from "@/lib/db";
import { blogService, ensureSchema } from "@/services/blogService";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// ── In-memory cache (60 s TTL) ────────────────────────────────────────────────
// Keyed by a string that encodes the query params so different filter
// combinations are cached independently.
const blogCache = new Map();
const BLOG_CACHE_TTL = 60_000; // 60 seconds
export function clearBlogCache() {
  blogCache.clear();
}

function getBlogCacheKey(page, limit, tag, category, search) {
  return `${page}:${limit}:${tag ?? ""}:${category ?? ""}:${search ?? ""}`;
}

function getBlogCache(key) {
  const entry = blogCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.ts > BLOG_CACHE_TTL) {
    blogCache.delete(key);
    return null;
  }
  return entry.data;
}

function setBlogCache(key, data) {
  if (blogCache.size > 100) {
    blogCache.clear();
  }
  blogCache.set(key, { data, ts: Date.now() });
}

export async function GET(request) {
  try {
    const searchParams = request.nextUrl?.searchParams || new URL(request.url).searchParams;
    const rawPage = parseInt(searchParams.get("page") || "1", 10);
    const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

    const rawLimit = (searchParams.get("limit") || "3").trim().toLowerCase();
    const isShowAll = rawLimit === "all";
    const parsedLimit = parseInt(rawLimit, 10);
    const limit = isShowAll
      ? "all"
      : Number.isFinite(parsedLimit) && parsedLimit > 0
        ? Math.min(parsedLimit, 200)
        : 3;

    const tag = (searchParams.get("tag") || "").trim();
    const category = (searchParams.get("category") || "").trim();
    const search = (searchParams.get("search") || "").trim();

    // ── Serve from cache if fresh ─────────────────────────────────────────
    const cacheKey = getBlogCacheKey(page, limit, tag, category, search);
    const cached = getBlogCache(cacheKey);
    if (cached) {
      return NextResponse.json(cached, {
        headers: {
          "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300",
          "X-Cache": "HIT",
        },
      });
    }

    try {
      let blogs = [];
      let total = 0;

      // Fetch only categories that currently have at least one published blog post
      let dbCategories = [];
      try {
        dbCategories = await blogService.getPublishedCategories();
      } catch (catErr) {
        console.warn("Failed to fetch dynamic categories:", catErr);
      }

      const whereClauses = ["b.status = 'published'"];
      const filterParams = [];

      if (tag) {
        whereClauses.push(
          "EXISTS (SELECT 1 FROM blog_tags bt_f JOIN tags t_f ON bt_f.tag_id = t_f.id WHERE bt_f.blog_id = b.id AND (t_f.slug = ? OR t_f.name = ?))"
        );
        filterParams.push(tag, tag);
      }

      if (category) {
        whereClauses.push("LOWER(b.category) = LOWER(?)");
        filterParams.push(category);
      }

      if (search) {
        const searchLike = `%${search}%`;
        whereClauses.push(
          "(b.title LIKE ? OR b.excerpt LIKE ? OR b.category LIKE ? OR b.seo_keywords LIKE ? OR b.focus_keyword LIKE ? OR EXISTS (SELECT 1 FROM blog_tags bt_s JOIN tags t_s ON bt_s.tag_id = t_s.id WHERE bt_s.blog_id = b.id AND t_s.name LIKE ?))"
        );
        filterParams.push(searchLike, searchLike, searchLike, searchLike, searchLike, searchLike);
      }

      const whereSql = `WHERE ${whereClauses.join(" AND ")}`;
      const countSql = `SELECT COUNT(*) as count FROM blogs b ${whereSql}`;

      const countResult = await executeQuery(countSql, filterParams);
      total = Number(countResult[0]?.count || 0);

      const totalPages = isShowAll ? 1 : Math.max(1, Math.ceil(total / limit));
      const safePage = isShowAll ? 1 : Math.min(page, totalPages);
      const offset = isShowAll ? 0 : (safePage - 1) * limit;

      const dataSql = isShowAll
        ? `SELECT b.id, b.slug, b.title, b.excerpt, b.category, b.img, b.author, b.published_at
           FROM blogs b
           ${whereSql}
           ORDER BY b.published_at DESC, b.id DESC`
        : `SELECT b.id, b.slug, b.title, b.excerpt, b.category, b.img, b.author, b.published_at
           FROM blogs b
           ${whereSql}
           ORDER BY b.published_at DESC, b.id DESC
           LIMIT ? OFFSET ?`;

      const dataParams = isShowAll ? filterParams : [...filterParams, limit, offset];
      const blogRows = await executeQuery(dataSql, dataParams);
      blogs = blogRows || [];

      // Format blog lists to match UI keys
      const formattedBlogs = blogs.map(b => ({
        id: b.id,
        slug: b.slug,
        title: b.title,
        excerpt: b.excerpt,
        category: b.category,
        img: b.img,
        author: b.author,
        published_at: b.published_at
      }));

      // Fetch and attach tags to the retrieved blogs
      if (formattedBlogs.length > 0) {
        const blogIds = formattedBlogs.map(b => b.id);
        const tagResults = await executeQuery(
          `SELECT bt.blog_id, t.id, t.name, t.slug 
           FROM blog_tags bt 
           JOIN tags t ON bt.tag_id = t.id 
           WHERE bt.blog_id IN (${blogIds.map(() => "?").join(",")})`,
          blogIds
        );

        formattedBlogs.forEach(b => {
          b.tags = (tagResults || [])
            .filter(t => t.blog_id === b.id)
            .map(t => ({ id: t.id, name: t.name, slug: t.slug }));
        });
      }

      const responsePayload = {
        data: formattedBlogs,
        categories: dbCategories,
        pagination: {
          total,
          page: safePage,
          limit,
          totalPages
        }
      };

      // ── Store in cache then respond ─────────────────────────────────────
      setBlogCache(cacheKey, responsePayload);

      return NextResponse.json(responsePayload, {
        headers: {
          "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300",
          "X-Cache": "MISS",
        },
      });

    } catch (dbError) {
      console.error("Database error:", dbError.message);
      return NextResponse.json({
        data: [],
        categories: [],
        pagination: { total: 0, page, limit, totalPages: 0 }
      });
    }

  } catch (error) {
    console.error("GET Blog API Error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve blog posts" },
      { status: 500 }
    );
  }
}

