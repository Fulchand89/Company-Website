import { NextResponse } from "next/server";
import { getPublicTestimonials } from "@/services/testimonialService";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const params = request.nextUrl.searchParams;
  const parsedPage = Number.parseInt(params.get("page"), 10);
  const rawLimit = (params.get("limit") || "9").trim().toLowerCase();
  const isShowAll = rawLimit === "all";
  const parsedLimit = Number.parseInt(rawLimit, 10);
  const page = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const limit = isShowAll
    ? "all"
    : Number.isSafeInteger(parsedLimit) && parsedLimit > 0
      ? Math.min(parsedLimit, 200)
      : 9;

  try {
    const payload = await getPublicTestimonials(page, limit);
    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "no-store",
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
