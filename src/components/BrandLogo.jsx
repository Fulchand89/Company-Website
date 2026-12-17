import Image from "@/components/SiteImage";

const logo = "/assets/images/logo-gtw.png";

export default function BrandLogo({ width, height, priority, className, style }) {
  return (
    <span className="relative inline-grid align-middle">
      <Image
        src={logo}
        alt="Gupta Tech Web"
        width={width}
        height={height}
        priority={priority}
        className={className}
        style={{ ...style, clipPath: "inset(0 0 20% 0)" }}
      />
      <Image
        src={logo}
        alt=""
        width={width}
        height={height}
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ clipPath: "inset(80% 0 0 0)", filter: "brightness(0) invert(1)" }}
        aria-hidden="true"
      />
    </span>
  );
}
