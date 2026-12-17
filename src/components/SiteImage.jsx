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

  const isCustomAssetSubpath =
    typeof resolved === "string" &&
    imageBase.startsWith("/") &&
    resolved.startsWith(`${imageBase}/`);

  // Only optimize app-relative images that Next.js can serve locally from public/.
  const direct =
    typeof resolved === "string" &&
    (!resolved.startsWith("/") || resolved.startsWith("//") || isDynamicUpload || isCustomAssetSubpath);

  return <Image {...props} src={resolved} unoptimized={unoptimized || direct} />;
}
