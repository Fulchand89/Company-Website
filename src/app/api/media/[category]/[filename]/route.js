import { imageContentType, readImage } from "@/lib/image-storage";

export async function GET(_request, { params }) {
  const { category, filename } = await params;
  const image = await readImage(category, filename);
  if (!image) return new Response(null, { status: 404 });

  return new Response(image, {
    headers: {
      "Content-Type": imageContentType(filename),
      "Cache-Control": "public, max-age=3600",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
