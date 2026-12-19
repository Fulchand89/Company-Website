"use client";

import { imageBackground } from "@/lib/image-url";
import Image from "@/components/SiteImage";
import Link from "next/link";
import { useState } from "react";
import ServiceTechStack from "@/components/ServiceTechStack";

/* ─────────────────────────────────────────────
   FAQ Accordion Item
   ───────────────────────────────────────────── */
function FaqItem({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-3 rounded-2xl overflow-hidden bg-gray-50 border border-gray-200/80 hover:border-gray-300 transition-all shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-100/70 transition"
      >
        <span>{faq.q}</span>
        <span className="ml-4 flex-shrink-0 w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center transition-transform duration-300">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`w-4 h-4 text-gray-700 transition-transform duration-300 ${open ? "-rotate-180" : "rotate-0"}`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5 pt-2 text-gray-600 leading-7 text-sm border-t border-gray-100 bg-white">
          {faq.a}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Reusable Service App Detail Page Component
   ───────────────────────────────────────────── */
export default function ServiceAppDetailPage({
  heroTitlePrefix,
  heroTitleColored,
  heroTitleSuffix,
  heroDesc1,
  heroDesc2,
  heroImage = "/assets/images/service/app/mobile-showcase-hero.png",
  aboutTitlePrefix,
  aboutTitleColored,
  aboutTitleSuffix,
  aboutDesc1,
  aboutDesc2,
  aboutImage1 = "/assets/images/service/web/web-about-light.jpg",
  aboutImage2 = "/assets/images/service/web/web-features-light.jpg",
  featuresTitle = "Key Features & Benefits",
  features = [],
  steps = [],
  howWeWorkDesc = "We combine strategy, technology, and innovation to deliver scalable, high-performance solutions. By leveraging modern frameworks and best practices, we ensure high speed, iron-clad security, and a seamless user experience.",
  servicesTitlePrefix,
  servicesTitleColored,
  servicesTitleSuffix,
  servicesDesc,
  servicesList = [],
  scalableTitleLine1,
  scalableTitleLine2,
  scalableTitleLine3,
  scalableDesc = "We architect production systems for predictable performance under peak traffic, pairing modular codebases with automated testing, security hardening, and zero-downtime cloud deployments.",
  scalableHighlights = [
    "Automated CI/CD delivery pipelines & regression QA",
    "Enterprise security hardening, SSL & encrypted data layers",
    "Cloud auto-scaling, CDN caching & real-time telemetry",
  ],
  scalableImage = "/assets/images/service/web/web-scalable-dark.jpg",
  whyChooseTitlePrefix,
  whyChooseTitleColored,
  whyChooseTitleSuffix,
  whyChooseDesc,
  whyItems = [],
  whyRightTitle,
  whyRightDesc1,
  whyRightDesc2,
  techStackTitlePrefix,
  techStackTitleColored,
  techStackTitleSuffix,
  techLogos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
  faqSubtitle = "Technical Architecture & Project Delivery",
  faqDesc,
  faqs = [],
  bannerTitle,
  bannerCtaText = "Get Our Quote →",
  bannerCtaHref = "/contact"
}) {
  return (
    <>
      {/* ══════════════ 1. HERO SECTION ══════════════ */}
      <section
        className="relative min-h-[550px] bg-cover bg-center bg-no-repeat text-white pt-32 pb-16 lg:pt-36 lg:pb-20 px-6 lg:px-10"
        style={{ backgroundImage: imageBackground("/assets/images/about/aboutbg.webp") }}
      >
        <div className="absolute inset-0 bg-black/80" />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Hero Text */}
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
                {heroTitlePrefix}
                <span className="text-[#b30d29]">{heroTitleColored}</span>
                {heroTitleSuffix}
              </h1>
              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed mb-5">
                {heroDesc1}
              </p>
              {heroDesc2 && (
                <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
                  {heroDesc2}
                </p>
              )}
            </div>

            {/* Right Hero Image */}
            <div className="flex justify-center">
              <Image
                src={heroImage}
                alt={`${heroTitlePrefix || ""}${heroTitleColored || ""}${heroTitleSuffix || ""}`}
                width={640}
                height={360}
                className="w-full max-w-xl h-auto object-cover rounded-2xl border border-white/10 shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 2. WHAT IS THE SERVICE ══════════════ */}
      <section className="bg-white py-16 lg:py-20 px-6 lg:px-10 text-black">
        <div className="max-w-7xl mx-auto w-full">
          {/* Top Row: Description */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="flex justify-center">
              <Image
                src={aboutImage1}
                alt={aboutTitleColored}
                width={600}
                height={375}
                className="w-full h-auto rounded-2xl object-cover border border-gray-200/80 shadow-sm"
              />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#111827] mb-6 leading-tight">
                {aboutTitlePrefix}
                <span className="text-[#b30d29]">{aboutTitleColored}</span>
                {aboutTitleSuffix}
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-4">
                {aboutDesc1}
              </p>
              {aboutDesc2 && (
                <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed">
                  {aboutDesc2}
                </p>
              )}
            </div>
          </div>

          {/* Bottom Row: Key Features Bullet Points & Circle Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-[#111827] mb-6">
                {featuresTitle}
              </h3>
              <ul className="space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
                {features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#b30d29] font-bold text-base">•</span>
                    {typeof f === "string" ? (
                      <span>{f}</span>
                    ) : (
                      <span>
                        <strong className="text-[#111827] font-semibold">
                          {f.title}:{" "}
                        </strong>
                        {f.desc}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <Image
                src={aboutImage2}
                alt="Key features and engineering standards"
                width={640}
                height={360}
                className="w-full h-auto rounded-2xl object-cover border border-gray-200/80 shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 3. HOW WE WORK ══════════════ */}
      <section className="py-16 lg:py-20 px-6 lg:px-10 bg-black text-white">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              How We <span className="text-[#b30d29]">Work</span>
            </h2>
            <p className="text-gray-400 mt-3 max-w-3xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed">
              {howWeWorkDesc}
            </p>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div
                key={i}
                className="bg-[#111113] border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[#b30d29] text-2xl font-bold block mb-4">
                    {step.num}
                  </span>
                  <h3 className="text-white text-xl font-bold mb-4">
                    {step.title}
                  </h3>
                  <ul className="space-y-2 text-gray-400 text-xs sm:text-sm">
                    {step.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 block" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ 4. SERVICES USED BY DEVELOPERS ══════════════ */}
      <section className="bg-white py-16 lg:py-20 px-6 lg:px-10 text-black">
        <div className="max-w-7xl mx-auto w-full">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#111827] mb-3">
              {servicesTitlePrefix}{" "}
              <span className="text-[#b30d29]">{servicesTitleColored}</span>{" "}
              {servicesTitleSuffix}
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm md:text-base max-w-3xl">
              {servicesDesc}
            </p>
          </div>

          {servicesList.some((item) => typeof item !== "string") ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {servicesList.map((item, i) => {
                const isString = typeof item === "string";
                const title = isString ? item : item.title;
                const desc = isString ? "" : item.desc;
                return (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-white border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:border-[#b30d29]/40 hover:shadow-md transition flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-red-50 text-[#b30d29] font-bold text-xs mb-4">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-bold text-base text-[#111827] mb-2.5 leading-snug">
                        {title}
                      </h3>
                      {desc && (
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                          {desc}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {servicesList.map((item, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] text-center flex items-center justify-center min-h-[80px]"
                >
                  <span className="font-semibold text-xs sm:text-sm text-[#111827] leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══════════════ 5. POWERFUL & SCALABLE ══════════════ */}
      <section className="py-16 lg:py-20 px-6 lg:px-10 bg-black text-white">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-5">
                {scalableTitleLine1}
                {scalableTitleLine2 && <><br />{scalableTitleLine2}</>}
                {scalableTitleLine3 && <><br />{scalableTitleLine3}</>}
              </h2>
              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                {scalableDesc}
              </p>
              <ul className="space-y-3 text-gray-300 text-xs sm:text-sm mb-8">
                {scalableHighlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-[#b30d29] font-bold">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center border border-[#b30d29] text-white bg-[#b30d29] hover:bg-red-700 transition px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold"
              >
                Discuss Your Architecture →
              </Link>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Image
                src={scalableImage}
                alt="Scalable solutions architecture"
                width={640}
                height={360}
                className="w-full max-w-xl h-auto object-cover rounded-2xl border border-white/10 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 6. WHY CHOOSE GUPTA TECH WEB ══════════════ */}
      <section className="bg-white py-16 lg:py-20 px-6 lg:px-10 text-black">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-2xl md:text-3xl font-bold text-[#111827] mb-3">
            {whyChooseTitlePrefix}{" "}
            <span className="text-[#b30d29]">{whyChooseTitleColored}</span>{" "}
            {whyChooseTitleSuffix}
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-10 max-w-4xl">
            {whyChooseDesc}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left 2 cols - 3 items */}
            <div className="lg:col-span-2 space-y-8">
              {whyItems.map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-[#b30d29] font-bold text-lg">⚙</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#111827] text-base sm:text-lg mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right dark card */}
            <div className="bg-[#18181b] text-white rounded-2xl p-8 border border-gray-800">
              <div className="w-10 h-10 rounded-lg bg-red-900/30 flex items-center justify-center mb-6">
                <span className="text-[#b30d29] font-bold text-lg">⚙</span>
              </div>
              <h3 className="font-bold text-lg sm:text-xl mb-4">
                {whyRightTitle}
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                {whyRightDesc1}
              </p>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-8">
                {whyRightDesc2}
              </p>
              <Link
                href="/contact"
                className="inline-block border border-gray-600 text-white text-xs font-semibold px-5 py-2.5 rounded-lg hover:border-[#b30d29] hover:text-[#b30d29] transition"
              >
                Contact →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 7. TECH STACK WE USE ══════════════ */}
      <ServiceTechStack
        titlePrefix={techStackTitlePrefix}
        titleColored={techStackTitleColored}
        titleSuffix={techStackTitleSuffix}
        items={techLogos}
      />

      {/* ══════════════ 8. FAQ ══════════════ */}
      <section className="w-full py-16 lg:py-20 px-6 lg:px-10 bg-white text-gray-900 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Left Column */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">FAQ's</h2>
              <h3 className="text-2xl font-bold text-[#b30d29] mb-3">
                Have questions ?
              </h3>
              <p className="font-semibold text-gray-700 mb-3 text-sm">
                We got answers.
              </p>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-6">
                {faqDesc}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center text-xs font-semibold border border-gray-300 text-gray-800 hover:border-[#b30d29] hover:text-[#b30d29] hover:bg-gray-50 transition px-5 py-2.5 rounded-lg"
              >
                Contact us →
              </Link>
            </div>

            {/* Right Column Accordion */}
            <div className="lg:col-span-2">
              <h5 className="text-[#b30d29] font-semibold mb-4 text-sm">
                {faqSubtitle}
              </h5>
              {faqs.map((faq, i) => (
                <FaqItem key={i} faq={faq} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 9. STRATEGIC SERVICES BANNER ══════════════ */}
      <section
        className="relative min-h-[300px] flex items-center bg-cover bg-center text-white overflow-hidden py-16 lg:py-20 px-6 lg:px-10"
        style={{ backgroundImage: imageBackground("/assets/images/service/bottom-bg.webp") }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl font-bold max-w-xl mb-6 leading-tight">
            {bannerTitle}
          </h2>
          <Link
            href={bannerCtaHref}
            className="inline-flex items-center text-sm font-semibold border border-white/80 text-white hover:bg-white hover:text-black transition px-6 py-2.5 rounded-lg"
          >
            {bannerCtaText}
          </Link>
        </div>
      </section>
    </>
  );
}
