function cleanEnvValue(value) {
  return (value || "").trim().replace(/^['"]|['"]$/g, "").replace(/\/+$/, "");
}

const imageBase = cleanEnvValue(process.env.NEXT_PUBLIC_IMAGE_BASE_URL);

function normalizeUploadBase(value) {
  return cleanEnvValue(value) || "/uploads";
}

const uploadBase = normalizeUploadBase(process.env.NEXT_PUBLIC_UPLOAD_BASE_URL);

function parseBaseInfo(rawBase) {
  if (!rawBase) return null;
  if (/^(https?:)?\/\//i.test(rawBase)) {
    try {
      const normalized = rawBase.startsWith("//") ? `https:${rawBase}` : rawBase;
      const parsed = new URL(normalized);
      return {
        origin: parsed.origin,
        hostname: parsed.hostname.toLowerCase(),
        basePath: parsed.pathname.replace(/\/+$/, ""),
      };
    } catch {
      return null;
    }
  }
  if (rawBase.startsWith("/")) {
    return {
      origin: null,
      hostname: null,
      basePath: rawBase.replace(/\/+$/, ""),
    };
  }
  return null;
}

const imageBaseInfo = parseBaseInfo(imageBase);
const uploadBaseInfo = parseBaseInfo(uploadBase);

function stripKnownPrefix(pathname, prefixPath) {
  if (!prefixPath || prefixPath === "/") return pathname;
  if (pathname === prefixPath) return "/";
  if (pathname.startsWith(`${prefixPath}/`)) {
    return pathname.slice(prefixPath.length);
  }
  return pathname;
}

function normalizeManagedPathname(rawPathname) {
  let pathname = rawPathname;
  if (uploadBaseInfo?.basePath && uploadBaseInfo.basePath !== "/uploads") {
    const strippedUpload = stripKnownPrefix(pathname, uploadBaseInfo.basePath);
    if (strippedUpload !== pathname) {
      pathname = `/uploads${strippedUpload}`;
    }
  }
  if (imageBaseInfo?.basePath && !pathname.startsWith("/uploads/")) {
    pathname = stripKnownPrefix(pathname, imageBaseInfo.basePath);
  }
  return pathname;
}

function isManagedImage(pathname) {
  return pathname.startsWith("/assets/images/") ||
    pathname.startsWith("/uploads/") ||
    pathname === "/favicon.ico";
}

export function getImageBaseUrl() {
  return imageBase;
}

export function getUploadBaseUrl() {
  return uploadBase;
}

export function uploadedImageUrl(category, filename, base = process.env.NEXT_PUBLIC_UPLOAD_BASE_URL) {
  return `${normalizeUploadBase(base)}/${category}/${filename}`;
}

export function imageUrl(source) {
  if (typeof source !== "string" || !source.trim()) return source;

  let url = source.trim();
  if (/^(https?:)?\/\//i.test(url)) {
    try {
      const parsed = new URL(url, "https://guptatechweb.com");
      const configuredSiteInfo = parseBaseInfo(cleanEnvValue(process.env.NEXT_PUBLIC_APP_URL));
      const hostname = parsed.hostname.toLowerCase();
      const managedHost =
        ["guptatechweb.com", "www.guptatechweb.com", "localhost", "127.0.0.1", "[::1]"].includes(hostname) ||
        (configuredSiteInfo?.origin && parsed.origin === configuredSiteInfo.origin) ||
        (imageBaseInfo?.origin && parsed.origin === imageBaseInfo.origin) ||
        (uploadBaseInfo?.origin && parsed.origin === uploadBaseInfo.origin);

      const canonicalPath = normalizeManagedPathname(parsed.pathname);
      if (!managedHost || !isManagedImage(canonicalPath)) return url;
      url = canonicalPath + parsed.search + parsed.hash;
    } catch {
      return url;
    }
  } else {
    if (/^(assets\/images\/|uploads\/)/.test(url)) url = "/" + url;
    const [pathOnly, suffix = ""] = url.split(/(?=[?#])/, 2);
    const canonicalPath = normalizeManagedPathname(pathOnly);
    if (isManagedImage(canonicalPath)) {
      url = canonicalPath + suffix;
    }
  }

  if (url.startsWith("/uploads/")) return uploadBase + url.slice("/uploads".length);
  if (isManagedImage(url.split(/[?#]/, 1)[0])) return imageBase + url;
  return url;
}

export function imageBackground(source) {
  return `url(${JSON.stringify(imageUrl(source))})`;
}

export function absoluteImageUrl(
  source,
  siteUrl = cleanEnvValue(process.env.NEXT_PUBLIC_APP_URL) || "https://guptatechweb.com"
) {
  return new URL(imageUrl(source), siteUrl).href;
}

export function resolveBlogImages(html) {
  if (typeof html !== "string" || !html) return "";
  return html.replace(/<(img|source)\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi, (tag, element) =>
    tag.replace(/(\s[\w:-]+)(\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s"'=<>]+))/g,
      (attribute, name, equals, doubleQuoted, singleQuoted, unquoted) => {
        const kind = name.trim().toLowerCase();
        const value = doubleQuoted ?? singleQuoted ?? unquoted;
        let resolved;
        if (kind === "src" && element.toLowerCase() === "img") {
          resolved = imageUrl(value);
        } else if (kind === "srcset") {
          resolved = value.replace(/(^\s*|,\s*)((?:https?:\/\/|\/\/|\/?(?:assets\/images|uploads)\/)[^\s,]+)/gi,
            (_candidate, separator, url) => separator + imageUrl(url));
        }
        if (resolved === undefined || resolved === value) return attribute;

        const escaped = resolved.replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        return name + equals + '"' + escaped + '"';
      })
  );
}
