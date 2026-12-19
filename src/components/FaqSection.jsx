"use client";

import Link from "next/link";
import { useState } from "react";

function FaqAccordionItem({ faq }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`rounded-xl border transition-all duration-200 overflow-hidden ${
        open
          ? "bg-[#fffafa] border-[#b30d29]/40 shadow-sm"
          : "bg-white border-gray-200 hover:border-gray-300 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-sm sm:text-base text-[#0f172a] hover:bg-gray-50/70 transition cursor-pointer"
      >
        <span className="leading-snug">{faq.q}</span>
        <span
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
            open
              ? "bg-[#b30d29] text-white rotate-180"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {open && (
        <div className="px-5 pb-5 pt-3 text-gray-600 leading-7 text-sm border-t border-gray-100 bg-white">
          {faq.a}
        </div>
      )}
    </div>
  );
}

export default function FaqSection({
  faqs = [],
  subtitle = "Frequently Asked Questions",
  description = "Have questions about scope, timeline, technology stack, or post-launch support? Our team is happy to guide you.",
  ctaHref = "/contact",
  ctaLabel = "Contact Us →",
  maxItems = 3,
  borderBottom = true,
}) {
  const visibleFaqs = Array.isArray(faqs) ? faqs.slice(0, maxItems) : [];

  return (
    <section
      className={`w-full py-16 lg:py-20 px-6 lg:px-10 bg-white text-gray-900 border-t border-gray-100 ${
        borderBottom ? "border-b" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column — Structured Professional Support Card */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl bg-[#f8fafc] border border-gray-200/90 p-7 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider text-[#b30d29] bg-[#b30d29]/8 border border-[#b30d29]/15 px-3 py-1 rounded-full mb-4">
                  FAQ&apos;s
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] leading-tight mb-1.5">
                  Have questions?
                </h2>
                <p className="text-lg font-bold text-[#b30d29] mb-4">
                  We&apos;ve got answers.
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-200/80 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center justify-center bg-[#b30d29] hover:bg-[#950a22] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-colors no-underline"
                >
                  {ctaLabel}
                </Link>
                <span className="text-xs font-medium text-gray-500">
                  Response within 24 hours
                </span>
              </div>
            </div>
          </div>

          {/* Right Column — Top 3 Accordion Items */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {subtitle && (
              <h5 className="text-xs font-bold uppercase tracking-wider text-[#b30d29] mb-4">
                {subtitle}
              </h5>
            )}
            <div className="space-y-3">
              {visibleFaqs.map((faq, index) => (
                <FaqAccordionItem key={index} faq={faq} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
