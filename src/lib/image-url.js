const imageBase = (process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "").trim().replace(/\/+$/, "");
function normalizeUploadBase(value) {
  return value?.trim().replace(/\/+$/, "") || "/uploads";
}

const uploadBase = normalizeUploadBase(process.env.NEXT_PUBLIC_UPLOAD_BASE_URL);

function isManagedImage(pathname) {
  return pathname.startsWith("/assets/images/") ||
    pathname.startsWith("/uploads/") ||
    pathname === "/favicon.ico";
}

export function uploadedImageUrl(category, filename, base) {
  return `${normalizeUploadBase(base)}/${category}/${filename}`;
}

export function imageUrl(source) {
  if (typeof source !== "string" || !source.trim()) return source;

  let url = source.trim();
  if (/^(https?:)?\/\//i.test(url)) {
    try {
      const parsed = new URL(url, "https://guptatechweb.com");
      const configuredSite = process.env.NEXT_PUBLIC_APP_URL;
      const managedHost = ["guptatechweb.com", "www.guptatechweb.com", "localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname) ||
        (configuredSite && parsed.origin === new URL(configuredSite).origin);
      if (!managedHost || !isManagedImage(parsed.pathname)) return url;
      url = parsed.pathname + parsed.search + parsed.hash;
    } catch {
      return url;
    }
  }

  if (/^(assets\/images\/|uploads\/)/.test(url)) url = "/" + url;
  if (url.startsWith("/uploads/")) return uploadBase + url.slice("/uploads".length);
  if (isManagedImage(url.split(/[?#]/, 1)[0])) return imageBase + url;
  return url;
}

export function imageBackground(source) {
  return `url(${JSON.stringify(imageUrl(source))})`;
}

export function absoluteImageUrl(source, siteUrl) {
  return new URL(imageUrl(source), siteUrl).href;
}

export function resolveBlogImages(html) {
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
