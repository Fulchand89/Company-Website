const BLOCK_TAG_REGEX =
  /<(p|h[1-6]|ul|ol|li|div|blockquote|table|thead|tbody|tr|th|td|pre|section|article|figure|hr)\b[^>]*>/i;

const INLINE_HTML_TOKEN_REGEX =
  /(<a\b[^>]*>[\s\S]*?<\/a>|<img\b[^>]*\/?>|<br\s*\/?>|<(strong|b|em|i|u|code)\b[^>]*>[\s\S]*?<\/\2>)/gi;

const COMMON_SECTION_TITLES = new Set([
  "introduction",
  "conclusion",
  "summary",
  "overview",
  "background",
  "methodology",
  "benefits",
  "features",
  "challenges",
  "solutions",
  "results",
  "takeaways",
  "key takeaways",
  "final thoughts",
  "faq",
  "faqs",
]);

const LOWERCASE_CONNECTORS = new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "but",
  "nor",
  "for",
  "yet",
  "so",
  "of",
  "in",
  "on",
  "at",
  "to",
  "by",
  "with",
  "from",
  "into",
  "onto",
  "over",
  "under",
  "vs",
  "is",
  "are",
  "was",
  "were",
  "be",
  "as",
]);

export function hasBlockHtmlMarkup(content) {
  if (typeof content !== "string") return false;
  return BLOCK_TAG_REGEX.test(content);
}

export function hasMeaningfulBlogContent(content) {
  if (typeof content !== "string") return false;
  if (/<(img|table)\b/i.test(content)) return true;
  const plain = content
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .trim();
  return plain.length > 0;
}

export function escapeHtmlPreservingEntities(text) {
  if (!text) return "";
  return text
    .replace(/&(?!(?:[a-zA-Z][a-zA-Z0-9]+|#\d+|#x[0-9a-fA-F]+);)/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function sanitizeHref(rawHref) {
  if (typeof rawHref !== "string") return null;
  const href = rawHref.trim();
  if (!href) return null;
  if (href.startsWith("/") || href.startsWith("#")) return href;
  try {
    const parsed = new URL(href);
    if (["http:", "https:", "mailto:", "tel:"].includes(parsed.protocol)) {
      return href;
    }
  } catch {
    return null;
  }
  return null;
}

export function sanitizeImageSrc(rawSrc) {
  if (typeof rawSrc !== "string") return null;
  const src = rawSrc.trim();
  if (!src) return null;
  if (src.startsWith("/")) return src;
  if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(src)) return src;
  try {
    const parsed = new URL(src);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return src;
    }
  } catch {
    return null;
  }
  return null;
}

function escapeAttr(val) {
  return String(val || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function isExternalHttpUrl(url) {
  if (!/^https?:\/\//i.test(url)) return false;
  try {
    const parsed = new URL(url);
    return !["guptatechweb.com", "www.guptatechweb.com"].includes(parsed.hostname.toLowerCase());
  } catch {
    return true;
  }
}

function buildLinkHtml(href, labelHtml) {
  const safe = sanitizeHref(href);
  if (!safe) return labelHtml;
  const extra = isExternalHttpUrl(safe)
    ? ' target="_blank" rel="noopener noreferrer"'
    : "";
  return `<a href="${escapeAttr(safe)}"${extra}>${labelHtml}</a>`;
}

function buildImageHtml(src, alt = "Blog image") {
  const safe = sanitizeImageSrc(src);
  if (!safe) return "";
  return `<img src="${escapeAttr(safe)}" alt="${escapeAttr(alt || "Blog image")}" loading="lazy" style="max-width:100%;height:auto" />`;
}

function formatPlainTextSegment(segment) {
  // Placeholder replacement ensures inline Markdown links/images don't get double-linkified.
  const tokens = [];
  const stash = (html) => {
    const key = `\u0000TOK${tokens.length}\u0000`;
    tokens.push(html);
    return key;
  };

  let out = segment;

  // Markdown images: ![alt](src)
  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (match, alt, src) => {
    const imgHtml = buildImageHtml(src, alt.trim() || "Blog image");
    return imgHtml ? stash(imgHtml) : match;
  });

  // Markdown links: [label](url)
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
    const safe = sanitizeHref(href);
    if (!safe) return label;
    return stash(buildLinkHtml(safe, escapeHtmlPreservingEntities(label)));
  });

  // Bare URLs: https://... or http://...
  out = out.replace(/https?:\/\/[^\s<>"']+/gi, (rawUrl) => {
    let url = rawUrl;
    let suffix = "";
    while (/[.,;:!?)]$/.test(url)) {
      if (url.endsWith(")")) {
        const opens = (url.match(/\(/g) || []).length;
        const closes = (url.match(/\)/g) || []).length;
        if (closes <= opens) break;
      }
      suffix = url.slice(-1) + suffix;
      url = url.slice(0, -1);
    }
    const safe = sanitizeHref(url);
    if (!safe) return rawUrl;
    return stash(buildLinkHtml(safe, escapeHtmlPreservingEntities(url))) + suffix;
  });

  out = escapeHtmlPreservingEntities(out);

  // Inline bold/italic/code markdown on escaped text (skip placeholders).
  out = out.replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[\s(])\*([^*\s][^*\n]*?[^*\s]|[^*\s])\*(?=$|[\s.,;:!?)\]])/g, "$1<em>$2</em>");
  out = out.replace(/`([^`\n]+?)`/g, "<code>$1</code>");

  return out.replace(/\u0000TOK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)] || "");
}

function formatInlineContent(rawLine) {
  if (!rawLine) return "";
  let result = "";
  let lastIndex = 0;

  INLINE_HTML_TOKEN_REGEX.lastIndex = 0;
  let match;
  while ((match = INLINE_HTML_TOKEN_REGEX.exec(rawLine)) !== null) {
    if (match.index > lastIndex) {
      result += formatPlainTextSegment(rawLine.slice(lastIndex, match.index));
    }
    result += match[0];
    lastIndex = INLINE_HTML_TOKEN_REGEX.lastIndex;
  }
  if (lastIndex < rawLine.length) {
    result += formatPlainTextSegment(rawLine.slice(lastIndex));
  }
  return result;
}

function isLikelyPlainHeading(line, hasFollowingContent) {
  if (!hasFollowingContent) return false;
  const stripped = line.replace(/\*\*|__|\*|_|`/g, "").trim();
  if (stripped.length < 2 || stripped.length > 95) return false;
  if (!/[A-Za-z]/.test(stripped)) return false;
  if (/https?:\/\/|www\.|<[a-z/]/i.test(stripped)) return false;
  if (/^[a-z]/.test(stripped)) return false;
  if (/[.,;:!\-–—"')]$/.test(stripped)) return false;
  if (/[.!]\s+[A-Z]/.test(stripped)) return false;

  const words = stripped.split(/\s+/).filter(Boolean);
  if (words.length === 0) return false;

  if (stripped.endsWith("?")) {
    return words.length >= 2 && words.length <= 15;
  }

  if (COMMON_SECTION_TITLES.has(stripped.toLowerCase())) {
    return true;
  }

  if (words.length > 12) return false;

  const contentWords = words
    .map((w) => w.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, ""))
    .filter((w) => w.length > 0 && !LOWERCASE_CONNECTORS.has(w.toLowerCase()));

  if (contentWords.length === 0) return false;
  const capitalizedCount = contentWords.filter((w) => /^[A-Z0-9]/.test(w)).length;
  return capitalizedCount / contentWords.length >= 0.85;
}

export function plainTextToHtml(rawText) {
  if (typeof rawText !== "string") return "";
  const normalized = rawText.replace(/\r\n?/g, "\n").trim();
  if (!normalized) return "";

  const lines = normalized.split("\n");
  const blocks = [];

  let listType = null; // "ul" | "ol"
  let listItems = [];
  let quoteLines = [];

  const flushList = () => {
    if (!listType || listItems.length === 0) return;
    const tag = listType;
    const itemsHtml = listItems.map((item) => `  <li>${formatInlineContent(item)}</li>`).join("\n");
    blocks.push(`<${tag}>\n${itemsHtml}\n</${tag}>`);
    listType = null;
    listItems = [];
  };

  const flushQuote = () => {
    if (quoteLines.length === 0) return;
    const inner = quoteLines.map((q) => `<p>${formatInlineContent(q)}</p>`).join("\n");
    blocks.push(`<blockquote>\n${inner}\n</blockquote>`);
    quoteLines = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      flushList();
      flushQuote();
      continue;
    }

    // Markdown headings
    const mdHeadingMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (mdHeadingMatch) {
      flushList();
      flushQuote();
      const level = mdHeadingMatch[1].length;
      const tag = level <= 2 ? "h2" : level === 3 ? "h3" : "h4";
      blocks.push(`<${tag}>${formatInlineContent(mdHeadingMatch[2].trim())}</${tag}>`);
      continue;
    }

    // Blockquote lines
    const quoteMatch = trimmed.match(/^>\s?(.*)$/);
    if (quoteMatch) {
      flushList();
      if (quoteMatch[1].trim()) {
        quoteLines.push(quoteMatch[1].trim());
      }
      continue;
    }
    flushQuote();

    // Unordered list items
    const ulMatch = trimmed.match(/^(?:[-*•●▪])\s+(.+)$/);
    if (ulMatch) {
      if (listType !== "ul") {
        flushList();
        listType = "ul";
      }
      listItems.push(ulMatch[1].trim());
      continue;
    }

    // Ordered list items (require active <ol> or a consecutive numbered item to avoid false positives)
    const olMatch = trimmed.match(/^\d+[.)]\s+(.+)$/);
    const nextTrimmed = lines.slice(i + 1).find((l) => l.trim().length > 0)?.trim() || "";
    const nextIsOrdered = /^\d+[.)]\s+/.test(nextTrimmed);
    if (olMatch && (listType === "ol" || nextIsOrdered)) {
      if (listType !== "ol") {
        flushList();
        listType = "ol";
      }
      listItems.push(olMatch[1].trim());
      continue;
    }

    flushList();

    // Standalone image URL or Markdown image on its own line
    const mdImageOnly = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (mdImageOnly) {
      const imgHtml = buildImageHtml(mdImageOnly[2], mdImageOnly[1].trim() || "Blog image");
      if (imgHtml) {
        blocks.push(`<p>${imgHtml}</p>`);
        continue;
      }
    }

    const standaloneImgUrl = trimmed.match(
      /^(https?:\/\/\S+|\/(?:uploads|assets)\/\S+)\.(?:png|jpe?g|webp|gif|svg)(?:\?\S*)?$/i
    );
    if (standaloneImgUrl) {
      const imgHtml = buildImageHtml(trimmed, "Blog image");
      if (imgHtml) {
        blocks.push(`<p>${imgHtml}</p>`);
        continue;
      }
    }

    if (/^<img\b[^>]*\/?>$/i.test(trimmed)) {
      blocks.push(`<p>${trimmed}</p>`);
      continue;
    }

    const hasFollowingContent = nextTrimmed.length > 0;
    if (isLikelyPlainHeading(trimmed, hasFollowingContent)) {
      blocks.push(`<h2>${formatInlineContent(trimmed)}</h2>`);
      continue;
    }

    blocks.push(`<p>${formatInlineContent(trimmed)}</p>`);
  }

  flushList();
  flushQuote();

  return blocks.join("\n");
}

export function ensureFormattedBlogHtml(rawContent) {
  if (typeof rawContent !== "string") return "";
  const trimmed = rawContent.trim();
  if (!trimmed) return "";
  if (hasBlockHtmlMarkup(trimmed)) return rawContent;
  return plainTextToHtml(trimmed);
}

const BLOCK_ELEMENT_TAGS = new Set([
  "p",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "ul",
  "ol",
  "li",
  "blockquote",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "div",
  "section",
  "article",
  "hr",
]);

function cleanDomNodes(nodes, doc) {
  const out = [];

  for (const node of Array.from(nodes)) {
    if (node.nodeType === 8) {
      // Skip comments (e.g. MS Word conditional comments)
      continue;
    }

    if (node.nodeType === 3) {
      const txt = node.nodeValue || "";
      if (txt) out.push(doc.createTextNode(txt));
      continue;
    }

    if (node.nodeType !== 1) continue;

    const rawTag = node.tagName.toLowerCase();
    if (["script", "style", "meta", "link", "noscript", "xml", "title"].includes(rawTag) || rawTag.includes(":")) {
      continue;
    }

    if (rawTag === "br") {
      out.push(doc.createElement("br"));
      continue;
    }

    if (rawTag === "hr") {
      out.push(doc.createElement("hr"));
      continue;
    }

    if (rawTag === "img") {
      const safeSrc = sanitizeImageSrc(node.getAttribute("src") || "");
      if (!safeSrc) continue;
      const img = doc.createElement("img");
      img.setAttribute("src", safeSrc);
      img.setAttribute("alt", node.getAttribute("alt") || "Blog image");
      img.setAttribute("loading", "lazy");
      img.setAttribute("style", "max-width:100%;height:auto");
      out.push(img);
      continue;
    }

    const cleanedChildren = cleanDomNodes(node.childNodes, doc);

    // Google Docs wraps pasted fragments in <b id="docs-internal-guid-..." style="font-weight:normal">.
    const styleAttr = (node.getAttribute("style") || "").toLowerCase();
    const idAttr = node.getAttribute("id") || "";
    const isDocsWrapper =
      /^docs-internal-guid/i.test(idAttr) ||
      (rawTag === "b" && /font-weight\s*:\s*(normal|400)/.test(styleAttr));

    if (isDocsWrapper) {
      out.push(...cleanedChildren);
      continue;
    }

    if (rawTag === "span" || rawTag === "font") {
      let wrapped = cleanedChildren;
      if (/font-weight\s*:\s*(bold|[6-9]00)/.test(styleAttr)) {
        const strong = doc.createElement("strong");
        wrapped.forEach((c) => strong.appendChild(c));
        wrapped = [strong];
      }
      if (/font-style\s*:\s*italic/.test(styleAttr)) {
        const em = doc.createElement("em");
        wrapped.forEach((c) => em.appendChild(c));
        wrapped = [em];
      }
      if (/text-decoration[^;]*underline/.test(styleAttr)) {
        const u = doc.createElement("u");
        wrapped.forEach((c) => u.appendChild(c));
        wrapped = [u];
      }
      out.push(...wrapped);
      continue;
    }

    if (rawTag === "a") {
      const safeHref = sanitizeHref(node.getAttribute("href") || "");
      if (!safeHref) {
        out.push(...cleanedChildren);
        continue;
      }
      const a = doc.createElement("a");
      a.setAttribute("href", safeHref);
      if (isExternalHttpUrl(safeHref)) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      }
      cleanedChildren.forEach((c) => a.appendChild(c));
      out.push(a);
      continue;
    }

    let targetTag = rawTag;
    if (rawTag === "h1") targetTag = "h2";
    else if (rawTag === "h5" || rawTag === "h6") targetTag = "h4";
    else if (rawTag === "b") targetTag = "strong";
    else if (rawTag === "i") targetTag = "em";

    if (rawTag === "div" || rawTag === "section" || rawTag === "article") {
      const classAttr = node.getAttribute("class") || "";
      if (classAttr.includes("blog-table-wrapper")) {
        const wrapper = doc.createElement("div");
        wrapper.setAttribute("class", "blog-table-wrapper");
        cleanedChildren.forEach((c) => wrapper.appendChild(c));
        out.push(wrapper);
        continue;
      }

      const hasNestedBlock = cleanedChildren.some(
        (c) => c.nodeType === 1 && BLOCK_ELEMENT_TAGS.has(c.tagName.toLowerCase())
      );
      if (hasNestedBlock) {
        out.push(...cleanedChildren);
        continue;
      }
      targetTag = "p";
    }

    if (targetTag === "li") {
      const li = doc.createElement("li");
      // Flatten Google Docs / Word <p> directly inside <li> into clean list text
      cleanedChildren.forEach((c) => {
        if (c.nodeType === 1 && c.tagName.toLowerCase() === "p") {
          while (c.firstChild) li.appendChild(c.firstChild);
        } else {
          li.appendChild(c);
        }
      });
      if ((li.textContent || "").trim() || li.querySelector("img")) {
        out.push(li);
      }
      continue;
    }

    const allowedTags = new Set([
      "h2",
      "h3",
      "h4",
      "p",
      "strong",
      "em",
      "u",
      "s",
      "del",
      "code",
      "pre",
      "ul",
      "ol",
      "blockquote",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
    ]);

    if (!allowedTags.has(targetTag)) {
      out.push(...cleanedChildren);
      continue;
    }

    const cleanEl = doc.createElement(targetTag);
    cleanedChildren.forEach((c) => cleanEl.appendChild(c));

    if (
      ["p", "h2", "h3", "h4", "strong", "em", "u"].includes(targetTag) &&
      !(cleanEl.textContent || "").replace(/\u00a0/g, " ").trim() &&
      !cleanEl.querySelector("img, br")
    ) {
      continue;
    }

    out.push(cleanEl);
  }

  return out;
}

function wrapTopLevelInlineNodes(nodes, doc) {
  const result = [];
  let inlineBucket = [];

  const flushInline = () => {
    if (inlineBucket.length === 0) return;
    const p = doc.createElement("p");
    inlineBucket.forEach((n) => p.appendChild(n));
    inlineBucket = [];
    const text = (p.textContent || "").replace(/\u00a0/g, " ").trim();
    if (text || p.querySelector("img")) {
      result.push(p);
    }
  };

  for (const node of nodes) {
    const isBlock = node.nodeType === 1 && BLOCK_ELEMENT_TAGS.has(node.tagName.toLowerCase());
    if (isBlock) {
      flushInline();
      result.push(node);
    } else if (node.nodeType === 1 && node.tagName.toLowerCase() === "br") {
      flushInline();
    } else {
      inlineBucket.push(node);
    }
  }
  flushInline();
  return result;
}

export function sanitizeEditorHtml(rawHtml) {
  if (typeof rawHtml !== "string" || !rawHtml.trim()) return "";
  if (typeof DOMParser === "undefined") return ensureFormattedBlogHtml(rawHtml);

  try {
    const parser = new DOMParser();
    const parsed = parser.parseFromString(rawHtml, "text/html");
    const cleanedNodes = cleanDomNodes(parsed.body.childNodes, parsed);
    const structuredNodes = wrapTopLevelInlineNodes(cleanedNodes, parsed);

    const container = parsed.createElement("div");
    structuredNodes.forEach((node) => container.appendChild(node));

    // Add readable newlines between top-level blocks so HTML view stays clean.
    const formatted = Array.from(container.children)
      .map((el) => el.outerHTML)
      .join("\n");
    return formatted || "";
  } catch {
    return rawHtml;
  }
}
