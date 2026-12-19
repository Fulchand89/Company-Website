import { NextResponse } from "next/server";
import { portfolioService } from "@/services/portfolioService";
import { getDefaultPublicProjectsResponse } from "@/lib/portfolioDefaults";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// ── In-memory cache (60 s TTL) ────────────────────────────────────────────────
// Keyed by "category:page:limit" so each distinct request is cached separately.
const portfolioCache = new Map();
const PORTFOLIO_CACHE_TTL = 60_000;
export function clearPortfolioCache() {
  portfolioCache.clear();
  portfolioService.clearPortfolioDetailCache?.();
}

function getPortfolioCacheKey(category, page, limit) {
  return `v2:${category}:${page}:${limit}`;
}

function getPortfolioCache(key) {
  const entry = portfolioCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.ts > PORTFOLIO_CACHE_TTL) {
    portfolioCache.delete(key);
    return null;
  }
  return entry.data;
}

function setPortfolioCache(key, data) {
  portfolioCache.set(key, { data, ts: Date.now() });
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const parsedPage = parseInt(searchParams.get("page") || "1", 10);
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const parsedLimit = parseInt(searchParams.get("limit") || "20", 10);
  const limit = Number.isFinite(parsedLimit) && parsedLimit > 0 ? parsedLimit : 20;
  const category = searchParams.get("category") || "all";

  try {
    // ── Serve from cache if fresh ─────────────────────────────────────────
    const cacheKey = getPortfolioCacheKey(category, page, limit);
    const cached = getPortfolioCache(cacheKey);
    if (cached) {
      return NextResponse.json(cached, {
        headers: {
          "Cache-Control": "public, max-age=0, s-maxage=60, must-revalidate",
          "X-Cache": "HIT",
        },
      });
    }

    const [result, categories] = await Promise.all([
      portfolioService.getPublicProjects({ category, page, limit }),
      portfolioService.getCategories({ activeOnly: true }),
    ]);

    const responsePayload = {
      data: result.data,
      pagination: result.pagination,
      categories,
    };

    // ── Populate cache ────────────────────────────────────────────────────
    setPortfolioCache(cacheKey, responsePayload);

    return NextResponse.json(responsePayload, {
      headers: {
        "Cache-Control": "public, max-age=0, s-maxage=60, must-revalidate",
        "X-Cache": "MISS",
      },
    });
  } catch (error) {
    console.warn("Portfolio DB fallback activated:", error?.code || error?.message || error);
    return NextResponse.json(
      getDefaultPublicProjectsResponse({ category, page, limit }),
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
          "X-Portfolio-Fallback": "true",
        },
      }
    );
  }
}
