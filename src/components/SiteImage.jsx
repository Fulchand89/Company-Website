import Image from "next/image";
import { imageUrl } from "@/lib/image-url";

export default function SiteImage({ src, unoptimized, ...props }) {
  const resolved = imageUrl(src);
  // Only optimize app-relative images that Next.js can serve locally.
  const direct = typeof resolved === "string" &&
    (!resolved.startsWith("/") || resolved.startsWith("//") || resolved.startsWith("/uploads/"));

  return <Image {...props} src={resolved} unoptimized={unoptimized || direct} />;
}
