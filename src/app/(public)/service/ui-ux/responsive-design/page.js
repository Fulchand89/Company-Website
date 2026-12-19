"use client";

import Image from "@/components/SiteImage";
import Link from "next/link";
import ServiceTechStack from "@/components/ServiceTechStack";
import { useState } from "react";

/* ─────────────────────────────────────────────
   How Responsive Design Works - 4 steps
   ───────────────────────────────────────────── */
const steps = [
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Mobile-First Planning",
    desc: "We prioritize essential layouts on mobile widths first, ensuring key content scales efficiently.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2" />
      </svg>
    ),
    title: "Breakpoint Definition",
    desc: "We establish column and grid shifts for standard viewports (mobile, tablet, desktop, wide screens).",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
      </svg>
    ),
    title: "Fluid Asset Setup",
    desc: "We define crop boundaries and SVG rules so visual banners scale without losing clarity.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
      </svg>
    ),
    title: "Responsive Diagnostics",
    desc: "We test spacing across viewport heights to ensure font sizing and element positions match visual flows.",
  },
];

/* ─────────────────────────────────────────────
   Key Features / Benefits
   ───────────────────────────────────────────── */
const features = [
  "Mobile-First Layout Planning Methodologies",
  "Fluid Grids & Viewport-Relative Spacing Layouts",
  "Scalable Typography Sheets for Desktop & Mobile",
  "Adaptive Navigation Systems (Hamburger to Bar shifts)",
  "Responsive SVGs & Scaling Image Spec Sheets",
  "Clean Layout Systems ready for Flexbox & CSS Grid",
  "Touch-safe interface targets with 48x48px boundaries",
  "Multi-viewport Clickable Prototypes in Figma",
  "Crisp Graphics optimized for Retina & High-DPI displays",
  "Viewport-agnostic contrast accessibility checks",
];

/* ─────────────────────────────────────────────
   FAQs
   ───────────────────────────────────────────── */
const faqs = [
  {
    q: "What is the difference between responsive and adaptive design?",
    a: "Responsive design adapts fluidly and continuously to any viewport width. Adaptive design uses static layouts optimized for preset dimensions. We focus on fully fluid responsive designs to support even non-standard screens.",
  },
  {
    q: "Why is responsive layout design important for search ranking (SEO)?",
    a: "Google uses mobile-first indexing to scan websites. A site that scales incorrectly on mobile screens receives significantly lower search result visibility.",
  },
  {
    q: "Which specific screen sizes do you design mockups for?",
    a: "We design layouts for standard mobile widths, portrait tablet widths, landscape tablet sizes, laptop boundaries, and ultra-wide desktops to cover the entire spectrum.",
  },
  {
    q: "How do you display complex data tables on mobile screens?",
    a: "We design horizontal-scrollable rows, card-based grid conversions, or priority-column collapsing schemes to ensure complex statistics remain perfectly legible.",
  },
  {
    q: "Do you test prototypes on actual physical devices?",
    a: "Yes. We run interactive Figma layouts on physical smartphones and tablet devices to test that button touch targets are easy to click and navigation is natural.",
  },
];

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
        <span className="text-sm sm:text-base">{faq.q}</span>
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
        <div className="px-6 pb-5 pt-2 text-gray-600 leading-7 text-xs sm:text-sm border-t border-gray-100 bg-white">
          {faq.a}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page Component
   ───────────────────────────────────────────── */
export default function ResponsiveDesignPage() {
  return (
    <div className="bg-black text-white font-sans">
      {/* ══════════════ 1. HERO SECTION ══════════════ */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Hero Text */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-8 tracking-tight">
              Responsive Design
            </h1>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
              Users access your products from a diverse array of hardware dimensions. We design layouts that scale dynamically across desktop, tablet, and mobile screens, guaranteeing that your brand message remains legible, balanced, and consistent on every device.
            </p>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8">
              We design flexible navigation headers, liquid grid systems, and smart typography scales. Our design sheets account for orientation shifts, touch vs. cursor interactions, and responsive assets, ensuring flawless visual quality.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center bg-[#b30d29] hover:bg-red-700 transition text-white px-6 py-3 rounded-xl text-sm font-semibold"
            >
              Optimize Your Responsive UI →
            </Link>
          </div>

          {/* Right Hero Image */}
          <div className="flex justify-center">
            <Image
              src="/assets/images/service/uiux-responsive-devices.png"
              alt="Responsive Multi-Device Design Showcase"
              width={600}
              height={375}
              className="w-full max-w-xl h-auto object-contain rounded-2xl border border-white/10 shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* ══════════════ 2. HOW RESPONSIVE DESIGN WORKS & KEY FEATURES ══════════════ */}
      <section className="bg-white text-black py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
          {/* Top Title & Subtitle */}
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-4 tracking-tight">
              How Our <span className="text-[#b30d29]">Responsive Design Process</span> Works
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              We compile fluid layout matrices to ensure your interface looks stunning, regardless of the screen aspect ratios.
            </p>
          </div>

          {/* Process Flow Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20 relative">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-start relative text-left">
                <div className="mb-4">
                  {step.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#111827] mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Row: Key Features Bullet Points & Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-extrabold text-[#111827] mb-6">
                Responsive Layout Features
              </h3>
              <ul className="space-y-3 text-gray-600 text-xs sm:text-sm leading-relaxed">
                {features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#111827] font-bold text-sm">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <Image
                src="/assets/images/protfolio/protfolio1.png"
                alt="Multi-Screen Responsive Interface Showcase"
                width={600}
                height={375}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 3. WHY RESPONSIVE DESIGN IS ESSENTIAL FOR BUSINESS GROWTH ══════════════ */}
      <section className="py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
              Why <span className="text-[#b30d29]">Fluid Screen Adaptability</span>
              <br />
              Maximizes Global Conversion Retention
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-xl">
              A majority of global web views originate from mobile viewports. If your website is difficult to zoom, read, or tap on a phone, users drop off instantly. Responsive design preserves readability, improves SEO ranking, and boosts conversions.
            </p>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="bg-[#18181c] p-4 rounded-2xl border border-white/10 w-full max-w-lg shadow-2xl">
              <Image
                src="/assets/images/service/uiux-app-showcase.png"
                alt="Responsive Device Adaptations preview"
                width={640}
                height={360}
                className="w-full h-auto object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 4. SECURE, SCALABLE & FUTURE-READY ══════════════ */}
      <section className="bg-white text-black py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <Image
                src="/assets/images/service/uiux-design-system.png"
                alt="Responsive Component System Tokens"
                width={600}
                height={375}
                className="w-full h-auto rounded-2xl object-contain border border-gray-200/80 shadow-sm"
              />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-6 leading-tight">
                Device-Agnostic <span className="text-[#b30d29]">&amp; Secure</span> Interface Architecture
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                We plan fluid layout grids that easily integrate with modern CSS layouts, ensuring columns, margins, and images adjust securely without overlapping content panels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ RESPONSIVE DESIGN TOOLS STACK ══════════════ */}
      <ServiceTechStack
        titlePrefix="Responsive"
        titleColored="Tools & Stack"
        titleSuffix="We Use"
        subtitle="Fluid grid design tools and modern frontend stylesheets engineered to render sharply across every mobile, tablet, and desktop viewport."
        items={[
          "figma",
          "adobexd",
          "framer",
          "webflow",
          "html5",
          "css3",
          "tailwind",
          "react",
          "nextjs",
          "vue",
          "typescript",
          "cloudflare",
        ]}
      />

      {/* ══════════════ 5. FAQ ══════════════ */}
      <section className="w-full py-16 lg:py-20 px-6 lg:px-10 bg-white text-gray-900 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Left Column */}
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-1">FAQ's</h2>
            <h3 className="text-2xl font-bold text-[#b30d29] mb-3">
              Have questions?
            </h3>
            <p className="font-semibold text-gray-700 mb-4 text-sm">
              We got answers.
            </p>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-8">
              Read how we define fluid breakpoints, optimize asset sizes, and check layouts across physical phone dimensions.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center text-xs font-semibold border border-gray-300 text-gray-800 hover:border-[#b30d29] hover:text-[#b30d29] hover:bg-gray-50 transition px-6 py-2.5 rounded-lg"
            >
              Contact Us →
            </Link>
          </div>

          {/* Right Column Accordion */}
          <div className="lg:col-span-2">
            <h5 className="text-[#b30d29] font-semibold mb-6 text-sm">
              Responsive Design Heuristics
            </h5>
            {faqs.map((faq, i) => (
              <FaqItem key={i} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ 6. BANNER ══════════════ */}
      <section className="bg-white text-black py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] leading-tight mb-8">
              Craft a Seamless Visual Experience on Every Single Screen
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center text-sm border border-gray-400 text-gray-800 hover:border-[#b30d29] hover:text-[#b30d29] transition px-6 py-3 rounded-xl font-medium"
            >
              Get Our Quote →
            </Link>
          </div>
          <div className="w-full md:w-auto flex justify-center">
            <Image
              src="/assets/images/service/uiux-responsive-devices.png"
              alt="Responsive Design Across Breakpoints"
              width={480}
              height={300}
              className="w-full max-w-md h-auto object-contain rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
