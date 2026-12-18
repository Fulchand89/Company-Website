function cleanEnvValue(value) {
  return (value || "").trim().replace(/^['"]|['"]$/g, "").replace(/\/+$/, "");
}

function buildRemotePatterns() {
  const candidates = [
    process.env.NEXT_PUBLIC_IMAGE_BASE_URL,
    process.env.NEXT_PUBLIC_UPLOAD_BASE_URL,
    process.env.NEXT_PUBLIC_APP_URL,
  ]
    .map(cleanEnvValue)
    .filter((v) => /^https?:\/\//i.test(v));

  const seen = new Set();
  const patterns = [];

  for (const rawUrl of candidates) {
    try {
      const parsed = new URL(rawUrl);
      const protocol = parsed.protocol.replace(":", "");
      if (protocol !== "http" && protocol !== "https") continue;
      const key = `${protocol}:${parsed.hostname}:${parsed.port}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const pattern = {
        protocol,
        hostname: parsed.hostname,
        pathname: "/**",
      };
      if (parsed.port) pattern.port = parsed.port;
      patterns.push(pattern);
    } catch {
      // Ignore invalid env URL strings
    }
  }

  return patterns;
}

function buildUploadRewrites() {
  const categoryPattern = ":category(blogs|events|portfolio|teams|testimonials|developers)";
  const rewrites = [
    {
      source: `/uploads/${categoryPattern}/:filename`,
      destination: `/api/media/:category/:filename`,
    },
  ];

  const customUploadBase = cleanEnvValue(process.env.NEXT_PUBLIC_UPLOAD_BASE_URL);
  if (customUploadBase.startsWith("/") && customUploadBase !== "/uploads") {
    rewrites.push({
      source: `${customUploadBase}/${categoryPattern}/:filename`,
      destination: `/api/media/:category/:filename`,
    });
  }

  return rewrites;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["192.168.1.11"],
  // ── Compression ──────────────────────────────────────────────────────────
  compress: true,

  async rewrites() {
    return {
      beforeFiles: buildUploadRewrites(),
    };
  },

  // ── Image optimization ───────────────────────────────────────────────────
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 3600, // Cache optimized images for 1 hour at CDN edge
    dangerouslyAllowSVG: false,
    remotePatterns: buildRemotePatterns(),
  },

  // ── Tree-shake large packages at build time ───────────────────────────────
  // Tells the compiler to rewrite wildcard imports into named imports so only
  // the icons/components actually used end up in the bundle.
  experimental: {
    optimizePackageImports: ["lucide-react", "swiper"],
    // Disable persistent dev disk cache to avoid multi-second compaction stalls on slow drives.
    turbopackFileSystemCacheForDev: false,
    // Keep Turbopack loaders in worker threads if Turbopack is invoked in restricted containers.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },

  // ── Cache headers for production CDN layer ─────────────────────────────
  async headers() {
    if (process.env.NODE_ENV !== "production") return [];
    return [
      {
        // Public images, icons, favicons, fonts
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // Favicon
        source: "/favicon.ico",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
