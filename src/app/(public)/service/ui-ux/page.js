"use client";

import Image from "@/components/SiteImage";
import Link from "next/link";
import ServiceTechStack from "@/components/ServiceTechStack";
import { useState } from "react";

/* ─────────────────────────────────────────────
   How UI/UX Design Works - 4 steps
   No generic eCommerce text
   ───────────────────────────────────────────── */
const steps = [
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: "User Research & Discovery",
    desc: "We define user personas, map customer journeys, and run competitive analysis to align design direction with real-world user behaviors.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: "Information Architecture",
    desc: "We establish content hierarchy, layout taxonomies, and high-level structural sitemaps to ensure intuitive navigation and clear task pathways.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "UI Design & Prototyping",
    desc: "We craft interactive visual layouts, micro-interactions, and high-fidelity Figma components that bring the product visual identity to life.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Usability Testing & Hand-off",
    desc: "We test design flows with real target users to uncover friction, optimize components, and export structured design systems for engineers.",
  },
];

/* ─────────────────────────────────────────────
   Key Features / Benefits
   ───────────────────────────────────────────── */
const features = [
  "In-Depth User Research, Persona & Empathy Mapping",
  "Low & High-Fidelity Wireframing & Prototyping",
  "User-Centered, Visual Interface Design",
  "A/B Layout Testing & Usability Diagnostics",
  "Cross-Platform Accessibility Compliance (WCAG 2.1)",
  "Micro-Interaction, Hover State & Animation Design",
  "Consistent Design System & Style Guide Development",
  "Information Architecture & Streamlined User Flows",
  "Modern Vector Assets & Scalable SVG Icon Integration",
  "Data-Driven Iterative Enhancements post-launch",
];

/* ─────────────────────────────────────────────
   FAQs - UI/UX General
   ───────────────────────────────────────────── */
const faqs = [
  {
    q: "Why is professional UI/UX design critical for digital products?",
    a: "An intuitive UI/UX design keeps users engaged, reduces friction, lowers app uninstall/drop-off rates, and directly improves business conversion metrics. It establishes product credibility from the very first interaction.",
  },
  {
    q: "What design systems and tools do you use?",
    a: "We primarily utilize Figma for UI design, layout wireframes, interactive prototyping, and unified design libraries. We also employ Adobe XD, Illustrator, and Principle to handle micro-animations and custom vector assets.",
  },
  {
    q: "How does your team transition design assets to developer teams?",
    a: "We provide clean, developer-ready Figma links using Dev Mode. Our files include structured styling guides, exportable SVGs/images, typography tokens, grid values, and interactive prototype flows to ensure seamless front-end implementation.",
  },
  {
    q: "Do you audit and redesign existing platforms?",
    a: "Yes. We perform UX audits on live websites and applications by evaluating layout heuristics, tracking friction spots, analyzing user reviews, and delivering a updated, high-converting redesigned interface.",
  },
  {
    q: "How do you guarantee cross-platform accessibility?",
    a: "We design with WCAG 2.1 standards in mind. This guarantees high color contrast ratios, distinct focus indicators, appropriate button touch targets, font readability thresholds, and logical keyboard layout flows.",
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

const uiUxSpecializations = [
  {
    title: "Website Design",
    desc: "Custom web interfaces, landing page visual hierarchies, and high-converting layouts engineered in Figma.",
    href: "/service/ui-ux/website-design",
  },
  {
    title: "Application Design",
    desc: "Ergonomic web & mobile product UI aligned with Apple HIG, Material 3, and SaaS workflow clarity.",
    href: "/service/ui-ux/application-design",
  },
  {
    title: "Responsive Design",
    desc: "Fluid multi-breakpoint design systems calibrated for seamless desktop, tablet, and mobile ergonomics.",
    href: "/service/ui-ux/responsive-design",
  },
];

const uiUxCapabilities = [
  {
    title: "Figma",
    desc: "Collaborative auto-layout component libraries, design tokens, and developer-ready Dev Mode handoffs.",
  },
  {
    title: "Adobe XD",
    desc: "Structured UI/UX interface mockups, vector asset workflows, and interactive multi-screen design specs.",
  },
  {
    title: "Wireframing",
    desc: "Low and high-fidelity structural blueprints defining clear content hierarchy and conversion paths early.",
  },
  {
    title: "Prototyping",
    desc: "Clickable interactive flows simulating transitions, gestures, and micro-interactions before engineering.",
  },
  {
    title: "User Experience Design",
    desc: "Research-backed usability flows, accessibility compliance, and friction-free journeys that lift retention.",
  },
];

/* ─────────────────────────────────────────────
   Page Component
   ───────────────────────────────────────────── */
export default function UiUxDesignPage() {
  return (
    <div className="bg-black text-white font-sans">
      {/* ══════════════ 1. HERO SECTION ══════════════ */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Hero Text */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-8 tracking-tight">
              UI/UX Design Services
            </h1>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
              User experience is the vital heartbeat of any digital product. Gupta Tech Web specializes in crafting intuitive user journeys and modern layouts that maximize retention, enhance engagement, and elevate brand credibility.
            </p>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8">
              We blend detailed audience research with premium visual systems, transforming conceptual wireframes into interactive prototypes. Our design system approach ensures visual alignment across mobile and web platforms.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center bg-[#b30d29] hover:bg-red-700 transition text-white px-6 py-3 rounded-xl text-sm font-semibold"
              >
                Start Your Design Project →
              </Link>
              <Link
                href="/service/ui-ux/website-design"
                className="inline-flex items-center border border-white/25 text-white hover:border-[#b30d29] hover:text-[#b30d29] transition px-5 py-3 rounded-xl text-sm font-medium"
              >
                Explore Web Design
              </Link>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="flex justify-center">
            <Image
              src="/assets/images/service/uiux-app-showcase.png"
              alt="UI/UX Design System & Product Mockup"
              width={600}
              height={375}
              className="w-full max-w-xl h-auto object-contain rounded-2xl border border-white/10 shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* ══════════════ 2. HOW UI UX DESIGN WORK & KEY FEATURES ══════════════ */}
      <section className="bg-white text-black py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
          {/* Top Title & Subtitle */}
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-4 tracking-tight">
              How Our <span className="text-[#b30d29]">UI/UX Process</span> Works
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              We leverage structural design methodology to map out high-performing user journeys, guaranteeing layouts that satisfy customers and reach milestones.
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
                Core Features & Benefits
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
                alt="Figma Design Systems & Wireframing"
                width={600}
                height={375}
                className="w-full h-auto object-contain rounded-2xl border border-gray-200/80 shadow-sm"
              />
            </div>
          </div>

          {/* Specialized UI/UX Tracks */}
          <div className="mt-16 pt-12 border-t border-gray-200">
            <h3 className="text-2xl font-extrabold text-[#111827] mb-6 text-center">
              Specialized UI/UX Design Capabilities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {uiUxSpecializations.map((spec) => (
                <Link
                  key={spec.href}
                  href={spec.href}
                  className="group p-6 rounded-2xl bg-gray-50 border border-gray-200/80 hover:border-[#b30d29] hover:bg-white transition shadow-sm no-underline flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-bold text-lg text-[#111827] group-hover:text-[#b30d29] transition mb-2">
                      {spec.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                      {spec.desc}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#b30d29]">Explore Service →</span>
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {uiUxCapabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="p-5 rounded-2xl bg-white border border-gray-200/80 shadow-sm"
                >
                  <h4 className="font-bold text-sm text-[#111827] mb-1.5">{cap.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 3. WHY UI/UX DESIGN IS ESSENTIAL FOR BUSINESS GROWTH ══════════════ */}
      <section className="py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
              Why <span className="text-[#b30d29]">Strategic UI/UX</span>
              <br />
              Drives Long-Term Business Success
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-xl">
              An engaging, human-centric design does not just look polished—it decreases drop-off rates, raises user conversion curves, and saves substantial developer resources by resolving navigation problems early in the cycle.
            </p>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="bg-[#18181c] p-4 rounded-2xl border border-white/10 w-full max-w-lg shadow-2xl">
              <Image
                src="/assets/images/service/uiux-responsive-devices.png"
                alt="Multi-Device Product Design Showcase"
                width={600}
                height={375}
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
                src="/assets/images/service/web/web-about-light.jpg"
                alt="Scalable System Design Mockups"
                width={640}
                height={360}
                className="w-full h-auto rounded-2xl object-cover border border-gray-200/80 shadow-sm"
              />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-6 leading-tight">
                Scalable Component Systems <span className="text-[#b30d29]">&amp; Future-Ready</span> Visuals
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                We develop comprehensive typography hierarchies, robust asset kits, and structured Figma UI tokens that support rapid front-end engineering, maintaining brand uniformity across mobile, web, and internal tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ DESIGN TOOLS & TECH STACK ══════════════ */}
      <ServiceTechStack
        titlePrefix="UI/UX Design"
        titleColored="Tools & Stack"
        titleSuffix="We Use"
        subtitle="Industry-standard prototyping suites, interactive builders, and production frontend frameworks for seamless design-to-code handoff."
        items={[
          "figma",
          "adobexd",
          "photoshop",
          "illustrator",
          "framer",
          "webflow",
          "html5",
          "css3",
          "tailwind",
          "react",
          "nextjs",
          "flutter",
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
              Learn about our collaborative prototyping cycle, visual guidelines, asset delivery structure, and accessibility practices.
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
              UI/UX Design Practices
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
              Transform Your Product with Human-Centric UI/UX Design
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
              src="/assets/images/protfolio/protfolio1.png"
              alt="Multi-Platform UI/UX Showcase"
              width={480}
              height={300}
              className="w-full max-w-md h-auto object-contain rounded-2xl"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
