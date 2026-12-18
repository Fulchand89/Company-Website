import { NextResponse } from "next/server";
import { getPublicTestimonials } from "@/services/testimonialService";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const params = request.nextUrl.searchParams;
  const parsedPage = Number.parseInt(params.get("page"), 10);
  const parsedLimit = Number.parseInt(params.get("limit"), 10);
  const page = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const limit = Number.isSafeInteger(parsedLimit) && parsedLimit > 0 ? Math.min(parsedLimit, 100) : 9;

  try {
    const { payload, cacheHit } = await getPublicTestimonials(page, limit);
    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        "X-Cache": cacheHit ? "HIT" : "MISS",
      },
    });
  } catch (error) {
    console.warn("Testimonials data unavailable:", error.message);
    return NextResponse.json({
      data: [],
      pagination: { total: 0, page, limit, totalPages: 0 },
    }, {
      headers: { "Cache-Control": "no-store" },
    });
  }
}
