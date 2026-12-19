"use client";

import Image from "@/components/SiteImage";
import Link from "next/link";
import ServiceTechStack from "@/components/ServiceTechStack";
import { useState } from "react";

/* ─────────────────────────────────────────────
   How Website Design Works - 4 steps
   ───────────────────────────────────────────── */
const steps = [
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Visual Discovery",
    desc: "We define the visual personality of your brand, compiling design boards, typography scales, and cohesive brand palettes.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
      </svg>
    ),
    title: "Grid Wireframing",
    desc: "We map out web layouts column by column, determining content priorities, banner grids, and strategic button placements.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: "Mockup Development",
    desc: "We build fully realized web designs in Figma, integrating premium layouts, hero graphics, and interactive navigation elements.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
      </svg>
    ),
    title: "Responsive Translation",
    desc: "We adjust web page widths for dynamic breakpoints, enabling developers to translate desktop graphics into fluid mobile sheets.",
  },
];

/* ─────────────────────────────────────────────
   Key Features / Benefits
   ───────────────────────────────────────────── */
const features = [
  "Custom Typography & Curated Color Palettes",
  "High-Converting Landing Page Layouts",
  "Intuitive Header Navigation & Footer Architectures",
  "Tailored E-Commerce Interface Pipelines",
  "Clean Layout Files structured with Auto-Layout",
  "Interactive Multi-Device Web Prototypes in Figma",
  "Accessible Design Patterns (Contrast & Readability)",
  "SEO-Friendly Visual Content Structuring",
  "Custom Graphics & SVG Icon Integration",
  "Detailed Website Style Guides for Engineering Teams",
];

/* ─────────────────────────────────────────────
   FAQs
   ───────────────────────────────────────────── */
const faqs = [
  {
    q: "Do you design custom websites or use existing templates?",
    a: "We design 100% custom web layouts in Figma from scratch. This guarantees that your website is tailored precisely to your brand guidelines, user expectations, and business goals.",
  },
  {
    q: "How do you optimize website design for user conversions?",
    a: "We structure layouts around clear visual hierarchies, putting high-priority calls to action in natural reading focal points. We also minimize design clutter to focus attention on conversion pathways.",
  },
  {
    q: "Can you redesign our existing corporate website?",
    a: "Absolutely. We audit your existing website, identify usability bottlenecks, restructure the user navigation, and modernize the visual styling while retaining your core brand elements.",
  },
  {
    q: "What design assets do we receive when the project completes?",
    a: "You receive organized Figma source files, high-resolution visual mockups, styled components, exportable icon assets (SVGs), and comprehensive typography/color tokens.",
  },
  {
    q: "How does website design influence search engine optimization (SEO)?",
    a: "Clean, semantic layouts with structured heading arrangements allow search bots to index your content effectively. Responsive, optimized layouts also satisfy search engine ranking parameters.",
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
export default function WebsiteDesignPage() {
  return (
    <div className="bg-black text-white font-sans">
      {/* ══════════════ 1. HERO SECTION ══════════════ */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Hero Text */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-8 tracking-tight">
              Website Design
            </h1>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
              Your website is the single most powerful touchpoint for your brand. At Gupta Tech Web, we create high-impact, custom website designs that align with your business objectives, establish instant credibility, and turn visitors into customers.
            </p>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8">
              From clean corporate landing pages to complex multi-tiered enterprise portals, our web layouts are crafted with precision. We combine visual hierarchies, strategic CTA placements, and modern typography to deliver website designs that stand out.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center bg-[#b30d29] hover:bg-red-700 transition text-white px-6 py-3 rounded-xl text-sm font-semibold"
            >
              Get Custom Web Mockups →
            </Link>
          </div>

          {/* Right Hero Image */}
          <div className="flex justify-center">
            <Image
              src="/assets/images/service/web/web-hero.jpg"
              alt="Website Design Mockups"
              width={640}
              height={360}
              className="w-full max-w-xl h-auto object-cover rounded-2xl border border-white/10 shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* ══════════════ 2. HOW WEBSITE DESIGN WORKS & KEY FEATURES ══════════════ */}
      <section className="bg-white text-black py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
          {/* Top Title & Subtitle */}
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-4 tracking-tight">
              How Our <span className="text-[#b30d29]">Website Design Process</span> Works
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              We employ a detailed grid-based web design methodology to align layouts with your user intentions and conversion targets.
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
                Web Layout Core Features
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
                src="/assets/images/service/uiux-design-system.png"
                alt="Figma Website Grid & Wireframe Architecture"
                width={600}
                height={375}
                className="w-full h-auto object-contain rounded-2xl border border-gray-200/80 shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 3. WHY WEBSITE DESIGN IS ESSENTIAL FOR BUSINESS GROWTH ══════════════ */}
      <section className="py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
              Why <span className="text-[#b30d29]">Premium Web Layouts</span>
              <br />
              Accelerate Digital Lead Generation
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-xl">
              First impressions are formed in seconds. A professionally designed website structures information effectively, keeps bounce rates low, and communicates your value proposition clearly. It forms the core of your digital conversion engine.
            </p>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="bg-white p-4 rounded-2xl border border-white/10 w-full max-w-lg shadow-2xl">
              <Image
                src="/assets/images/protfolio/protfolio2.png"
                alt="Custom Website UI Design Showcase"
                width={560}
                height={360}
                className="w-full h-auto object-contain rounded-xl"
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
                src="/assets/images/protfolio/protfolio3.png"
                alt="Responsive Web Portal Design Showcase"
                width={600}
                height={375}
                className="w-full h-auto rounded-2xl object-contain border border-gray-200/80 shadow-sm"
              />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-6 leading-tight">
                Conversion-Focused <span className="text-[#b30d29]">&amp; Clean</span> Web Interface Designs
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                We create secure, accessible, and fast-loading interface structures in Figma, helping frontend developers build pixel-perfect headers, grid-based listings, and seamless checkout pages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ WEBSITE DESIGN TOOLS STACK ══════════════ */}
      <ServiceTechStack
        titlePrefix="Website Design"
        titleColored="Tools & Stack"
        titleSuffix="We Use"
        subtitle="Collaborative wireframing platforms, design systems, and responsive UI frameworks used to craft high-converting web experiences."
        items={[
          "figma",
          "adobexd",
          "photoshop",
          "illustrator",
          "webflow",
          "framer",
          "html5",
          "css3",
          "tailwind",
          "react",
          "nextjs",
          "wordpress",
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
              Read how our web mockups are designed, redline guides are built, and typography hierarchy is maintained.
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
              Website Design Deliverables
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
              Build a High-Converting Website Designed for Your Audience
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
              src="/assets/images/service/uiux-app-showcase.png"
              alt="Website & SaaS Design Concept"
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
