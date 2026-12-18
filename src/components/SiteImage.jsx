import Image from "next/image";
import { getImageBaseUrl, getUploadBaseUrl, imageUrl } from "@/lib/image-url";

export default function SiteImage({ src, unoptimized, ...props }) {
  const resolved = imageUrl(src);
  const uploadBase = getUploadBaseUrl();
  const imageBase = getImageBaseUrl();

  const isDynamicUpload =
    typeof resolved === "string" &&
    (resolved.startsWith("/uploads/") ||
      (uploadBase.startsWith("/") && resolved.startsWith(`${uploadBase}/`)));

  // The media rewrite serves these raster uploads through the local image optimizer.
  const canOptimizeUpload = isDynamicUpload &&
    /\/(blogs|events|portfolio|teams|testimonials|developers)\/[^/?#]+\.(jpe?g|png|webp|avif)(?:[?#]|$)/i.test(resolved);

  const isCustomAssetSubpath =
    typeof resolved === "string" &&
    imageBase.startsWith("/") &&
    resolved.startsWith(`${imageBase}/`);

  // Keep external images and other upload types on their original URLs.
  const direct =
    typeof resolved === "string" &&
    (!resolved.startsWith("/") || resolved.startsWith("//") || (isDynamicUpload && !canOptimizeUpload) || isCustomAssetSubpath);

  return <Image {...props} src={resolved} unoptimized={unoptimized || direct} />;
}
