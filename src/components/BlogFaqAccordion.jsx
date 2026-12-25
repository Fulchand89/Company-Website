"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

function BlogFaqItem({ item, index }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`rounded-xl border transition-all duration-200 overflow-hidden ${
        open
          ? "bg-slate-900/90 border-[#dc3545]/60 shadow-lg shadow-red-950/20"
          : "bg-slate-950 border-slate-800 hover:border-slate-700"
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`blog-faq-answer-${index}`}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-base sm:text-[17px] text-white hover:bg-slate-900/60 transition-colors cursor-pointer bg-transparent border-none"
      >
        <span className="leading-snug">{item.question}</span>
        <span
          className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
            open
              ? "bg-[#dc3545] text-white rotate-180"
              : "bg-slate-900 text-slate-300 border border-slate-700"
          }`}
        >
          <ChevronDown className="w-4 h-4" aria-hidden="true" />
        </span>
      </button>

      {open && (
        <div
          id={`blog-faq-answer-${index}`}
          className="blog-rich-content px-5 pb-5 pt-3 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-800/80 [&>p:last-child]:mb-0"
          dangerouslySetInnerHTML={{ __html: item.answerHtml }}
        />
      )}
    </div>
  );
}

export default function BlogFaqAccordion({
  headingId,
  headingTag = "h2",
  headingTitle,
  introHtml = "",
  items = [],
}) {
  if (!Array.isArray(items) || items.length === 0) return null;

  const HeadingTag = headingTag === "h3" || headingTag === "h4" ? headingTag : "h2";

  return (
    <section className="mt-8" aria-labelledby={headingId || undefined}>
      {headingTitle && (
        <HeadingTag
          id={headingId || undefined}
          className={
            HeadingTag === "h2"
              ? "text-2xl font-bold text-white mt-8 mb-4 scroll-mt-24"
              : "text-xl font-semibold text-slate-100 mt-6 mb-3 scroll-mt-24"
          }
        >
          {headingTitle}
        </HeadingTag>
      )}

      {introHtml && (
        <div
          className="blog-rich-content mb-5"
          dangerouslySetInnerHTML={{ __html: introHtml }}
        />
      )}

      <div className="space-y-3 not-prose">
        {items.map((item, idx) => (
          <BlogFaqItem
            key={`${headingId || "faq"}-${idx}`}
            item={item}
            index={`${headingId || "faq"}-${idx}`}
          />
        ))}
      </div>
    </section>
  );
}
