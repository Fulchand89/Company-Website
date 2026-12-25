const VOID_HTML_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
]);

const FAQ_HEADING_REGEX = /(?:\bfaq(?:s|'s)?\b|frequently\s+asked\s+questions)/i;
const ANSWER_BLOCK_TAGS = new Set(["p", "ul", "ol", "blockquote", "div"]);

function stripHtmlTags(html) {
  return String(html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function makeHeadingId(text) {
  return stripHtmlTags(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function decodeBasicEntities(text) {
  return String(text || "")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&rsquo;|&lsquo;/gi, "'")
    .replace(/&rdquo;|&ldquo;/gi, '"')
    .replace(/&ndash;/gi, "-")
    .replace(/&mdash;/gi, "—")
    .replace(/&nbsp;/gi, " ");
}

/**
 * Splits normalized blog HTML into top-level block elements while preserving
 * nested HTML (lists, blockquotes, wrapped tables, inline formatting).
 */
export function splitTopLevelHtmlBlocks(html) {
  if (!html || typeof html !== "string") return [];

  const blocks = [];
  const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^>]*\/?>/g;

  let cursor = 0;
  let depth = 0;
  let activeStart = -1;
  let activeTag = "";
  let activeAttrs = "";
  let activeOpenEnd = -1;

  for (const match of html.matchAll(tagRegex)) {
    const rawTag = match[0];
    const tagName = match[1].toLowerCase();
    const index = match.index ?? 0;
    const isClosing = rawTag.startsWith("</");
    const isSelfClosing = rawTag.endsWith("/>") || VOID_HTML_TAGS.has(tagName);

    if (depth === 0 && !isClosing) {
      const gap = html.slice(cursor, index);
      if (gap.trim()) {
        blocks.push({ tag: "#raw", html: gap, innerHtml: gap, attrs: "" });
      }

      if (isSelfClosing) {
        blocks.push({ tag: tagName, html: rawTag, innerHtml: "", attrs: "" });
        cursor = index + rawTag.length;
        continue;
      }

      activeStart = index;
      activeTag = tagName;
      activeOpenEnd = index + rawTag.length;
      activeAttrs = rawTag.slice(1 + tagName.length, rawTag.length - 1);
      depth = 1;
      continue;
    }

    if (depth > 0) {
      if (isClosing) {
        depth -= 1;
        if (depth === 0) {
          const fullEnd = index + rawTag.length;
          blocks.push({
            tag: activeTag,
            html: html.slice(activeStart, fullEnd),
            innerHtml: html.slice(activeOpenEnd, index),
            attrs: activeAttrs,
          });
          cursor = fullEnd;
        }
      } else if (!isSelfClosing) {
        depth += 1;
      }
    }
  }

  if (cursor < html.length) {
    const trailing = html.slice(cursor);
    if (trailing.trim()) {
      blocks.push({ tag: "#raw", html: trailing, innerHtml: trailing, attrs: "" });
    }
  }

  return blocks;
}

function isQuestionParagraph(block) {
  if (!block || block.tag !== "p") return false;
  const inner = block.innerHtml.trim();

  if (/^\s*<(?:strong|b)\b[^>]*>[\s\S]*?<\/(?:strong|b)>\s*(?:<br\s*\/?>\s*)+[\s\S]+$/i.test(inner)) {
    return true;
  }

  const boldOnly = inner.match(/^\s*<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>\s*$/i);
  if (boldOnly) {
    const qText = decodeBasicEntities(stripHtmlTags(boldOnly[1]));
    return Boolean(qText);
  }

  const boldInline = inner.match(/^\s*<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>\s*[:\-–]?\s*[\s\S]+$/i);
  if (boldInline) {
    const qText = decodeBasicEntities(stripHtmlTags(boldInline[1]));
    return qText.endsWith("?") || /^(?:q\s*\d+|\d+[.)])/i.test(qText);
  }

  const plain = decodeBasicEntities(stripHtmlTags(inner));
  return /^(?:q\s*\d+[.:)]|\d+[.)])\s+[^\n]+\?/i.test(plain);
}

function extractInlineFaqFromParagraph(inner) {
  const trimmed = inner.trim();

  // Case 1: <strong>Question</strong><br>Answer...
  const brMatch = trimmed.match(
    /^\s*<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>\s*(?:<br\s*\/?>\s*)+([\s\S]+)$/i
  );
  if (brMatch) {
    const question = decodeBasicEntities(stripHtmlTags(brMatch[1]));
    const answerBody = brMatch[2].trim();
    if (question && answerBody) {
      return {
        question,
        answerHtml: `<p>${answerBody}</p>`,
        needsFollowingBlocks: false,
      };
    }
  }

  // Case 2: <p><strong>Question?</strong></p> + next block(s) as answer
  const boldOnlyMatch = trimmed.match(/^\s*<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>\s*$/i);
  if (boldOnlyMatch) {
    const question = decodeBasicEntities(stripHtmlTags(boldOnlyMatch[1]));
    if (question) {
      return {
        question,
        answerHtml: "",
        needsFollowingBlocks: true,
      };
    }
  }

  // Case 3: <p><strong>1. Question?</strong> Answer text...</p> (no <br>)
  const boldInlineMatch = trimmed.match(
    /^\s*<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>\s*[:\-–]?\s*([\s\S]+)$/i
  );
  if (boldInlineMatch) {
    const question = decodeBasicEntities(stripHtmlTags(boldInlineMatch[1]));
    const answerBody = boldInlineMatch[2].trim();
    if (question && answerBody && (question.endsWith("?") || /^(?:q\s*\d+|\d+[.)])/i.test(question))) {
      return {
        question,
        answerHtml: `<p>${answerBody}</p>`,
        needsFollowingBlocks: false,
      };
    }
  }

  // Case 4: Plain text <p>1. Question?<br>Answer</p> or <p>Q1. Question?</p>
  const plainBrMatch = trimmed.match(/^([\s\S]*?\?)\s*(?:<br\s*\/?>\s*)+([\s\S]+)$/i);
  if (plainBrMatch) {
    const question = decodeBasicEntities(stripHtmlTags(plainBrMatch[1]));
    const answerBody = plainBrMatch[2].trim();
    if (question && answerBody) {
      return {
        question,
        answerHtml: `<p>${answerBody}</p>`,
        needsFollowingBlocks: false,
      };
    }
  }

  const plainText = decodeBasicEntities(stripHtmlTags(trimmed));
  if (/^(?:q\s*\d+[.:)]|\d+[.)])\s+[^\n]+\?/i.test(plainText)) {
    return {
      question: plainText,
      answerHtml: "",
      needsFollowingBlocks: true,
    };
  }

  return null;
}

function parseFaqItemsFromSection(sectionBlocks, faqHeadingLevel) {
  const introBlocks = [];
  const items = [];
  let i = 0;

  const isQuestionHeading = (block) => {
    if (!block) return false;
    const match = block.tag.match(/^h([2-6])$/);
    if (!match) return false;
    const level = Number(match[1]);
    return level > faqHeadingLevel && level <= 4;
  };

  while (i < sectionBlocks.length) {
    const block = sectionBlocks[i];

    // Heading-style FAQ question: <h3>1. Question?</h3> + following <p>/<ul>/<ol>
    if (isQuestionHeading(block)) {
      const question = decodeBasicEntities(stripHtmlTags(block.innerHtml));
      const answerParts = [];
      let j = i + 1;
      while (j < sectionBlocks.length) {
        const nextBlock = sectionBlocks[j];
        if (isQuestionHeading(nextBlock) || isQuestionParagraph(nextBlock)) break;
        if (ANSWER_BLOCK_TAGS.has(nextBlock.tag)) {
          answerParts.push(nextBlock.html);
        }
        j += 1;
      }
      if (question && answerParts.length > 0) {
        items.push({ question, answerHtml: answerParts.join("\n") });
        i = j;
        continue;
      }
    }

    // Paragraph-style FAQ question
    if (block.tag === "p") {
      const extracted = extractInlineFaqFromParagraph(block.innerHtml);
      if (extracted) {
        const answerParts = extracted.answerHtml ? [extracted.answerHtml] : [];
        let j = i + 1;
        while (j < sectionBlocks.length) {
          const nextBlock = sectionBlocks[j];
          if (isQuestionHeading(nextBlock) || isQuestionParagraph(nextBlock)) break;
          if (extracted.needsFollowingBlocks && ANSWER_BLOCK_TAGS.has(nextBlock.tag)) {
            answerParts.push(nextBlock.html);
          } else if (!extracted.needsFollowingBlocks && (nextBlock.tag === "ul" || nextBlock.tag === "ol")) {
            answerParts.push(nextBlock.html);
          } else {
            break;
          }
          j += 1;
        }
        if (answerParts.length > 0) {
          items.push({ question: extracted.question, answerHtml: answerParts.join("\n") });
          i = j;
          continue;
        }
      }
    }

    // Non-question intro text before first FAQ item
    if (items.length === 0) {
      introBlocks.push(block.html);
      i += 1;
      continue;
    }

    // Trailing non-FAQ content after items: stop FAQ parsing and keep as normal HTML
    return {
      introHtml: introBlocks.join("\n"),
      items,
      trailingHtml: sectionBlocks.slice(i).map((b) => b.html).join("\n"),
    };
  }

  return {
    introHtml: introBlocks.join("\n"),
    items,
    trailingHtml: "",
  };
}

/**
 * Splits formatted blog HTML into ordered render segments, automatically turning
 * any FAQ section into an interactive FAQ accordion segment while leaving all
 * non-FAQ content and heading anchors intact.
 */
export function splitBlogContentSegments(html) {
  const blocks = splitTopLevelHtmlBlocks(html);
  if (blocks.length === 0) return [];

  const segments = [];
  let htmlBuffer = [];

  const flushHtmlBuffer = () => {
    if (htmlBuffer.length > 0) {
      segments.push({ type: "html", html: htmlBuffer.join("\n") });
      htmlBuffer = [];
    }
  };

  let idx = 0;
  while (idx < blocks.length) {
    const block = blocks[idx];
    const headingMatch = block.tag.match(/^h([2-4])$/);

    if (headingMatch && FAQ_HEADING_REGEX.test(stripHtmlTags(block.innerHtml))) {
      const faqLevel = Number(headingMatch[1]);
      let endIdx = idx + 1;

      while (endIdx < blocks.length) {
        const candidate = blocks[endIdx];
        const candidateHeading = candidate.tag.match(/^h([1-6])$/);
        if (candidateHeading && Number(candidateHeading[1]) <= faqLevel) {
          break;
        }
        if (candidate.tag === "blockquote" && /<h4>/i.test(candidate.innerHtml)) {
          break;
        }
        endIdx += 1;
      }

      const sectionBlocks = blocks.slice(idx + 1, endIdx);
      const parsed = parseFaqItemsFromSection(sectionBlocks, faqLevel);

      if (parsed.items.length > 0) {
        flushHtmlBuffer();
        const headingTitle = decodeBasicEntities(stripHtmlTags(block.innerHtml));
        const existingIdMatch = block.attrs.match(/\sid=["']([^"']+)["']/i);
        const headingId = existingIdMatch ? existingIdMatch[1] : makeHeadingId(headingTitle);

        segments.push({
          type: "faq",
          headingId,
          headingTag: block.tag,
          headingTitle,
          introHtml: parsed.introHtml,
          items: parsed.items,
        });

        if (parsed.trailingHtml) {
          htmlBuffer.push(parsed.trailingHtml);
        }
        idx = endIdx;
        continue;
      }
    }

    htmlBuffer.push(block.html);
    idx += 1;
  }

  flushHtmlBuffer();
  return segments;
}

/**
 * Generates Table of Contents entries matching rendered headings, excluding
 * sub-headings consumed into collapsible FAQ items.
 */
export function buildBlogTocFromSegments(segments) {
  const toc = [];
  for (const seg of segments) {
    if (seg.type === "faq") {
      if (seg.headingTag === "h2" || seg.headingTag === "h3") {
        toc.push({
          tag: seg.headingTag,
          text: seg.headingTitle,
          id: seg.headingId,
        });
      }
      continue;
    }

    const matches = [...seg.html.matchAll(/<(h2|h3)[^>]*>(.*?)<\/\1>/gi)];
    for (const m of matches) {
      const tag = m[1].toLowerCase();
      const text = decodeBasicEntities(stripHtmlTags(m[2]));
      const idMatch = m[0].match(/\sid=["']([^"']+)["']/i);
      const id = idMatch ? idMatch[1] : makeHeadingId(text);
      toc.push({ tag, text, id });
    }
  }
  return toc;
}
