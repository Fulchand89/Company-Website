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

  // Runtime uploads are served by the media route and can exist outside public/.
  const direct =
    typeof resolved === "string" &&
    (!resolved.startsWith("/") || resolved.startsWith("//") || isDynamicUpload || isCustomAssetSubpath);

  return <Image {...props} src={resolved} unoptimized={unoptimized || direct} />;
}
