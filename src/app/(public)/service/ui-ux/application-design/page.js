"use client";

import Image from "@/components/SiteImage";
import Link from "next/link";
import ServiceTechStack from "@/components/ServiceTechStack";
import { useState } from "react";

/* ─────────────────────────────────────────────
   How Application Design Works - 4 steps
   ───────────────────────────────────────────── */
const steps = [
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
      </svg>
    ),
    title: "User Flow Mapping",
    desc: "We construct screen-to-screen logic structures, ensuring minimal tap actions to complete standard actions.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2" />
      </svg>
    ),
    title: "Wireframing States",
    desc: "We outline active, disabled, loading, and error states for every critical view inside the system.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Component Structuring",
    desc: "We construct comprehensive Figma component systems using nested auto-layout structures to ensure consistency.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#b30d29]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Clickable Prototyping",
    desc: "We compile clickable prototypes in Figma, simulating actual app behavior to test usability boundaries.",
  },
];

/* ─────────────────────────────────────────────
   Key Features / Benefits
   ───────────────────────────────────────────── */
const features = [
  "HIG (iOS) & Material Design (Android) Interface Compliance",
  "Scalable App Component Libraries & Styling Sheets",
  "Touch-Optimized Grids & reach target guidelines",
  "High-Performance Web App & Dashboard layouts",
  "Intuitive Wizards & multi-step forms layouts",
  "Responsive screen translations for desktop/mobile views",
  "Error Diagnostics & success states component styling",
  "Interactive Prototype animations in Figma",
  "Redline specifications for frontend developers",
  "Custom dynamic SVG icons and visual assets",
];

/* ─────────────────────────────────────────────
   FAQs
   ───────────────────────────────────────────── */
const faqs = [
  {
    q: "Do you design interfaces for both iOS and Android applications?",
    a: "Yes. We design interface components following Apple Human Interface Guidelines (HIG) and Android Material Design rules, optimizing layout sizing and actions for each operating system.",
  },
  {
    q: "What is a Component Design System and why is it important?",
    a: "A Design System is a unified library containing buttons, dropdowns, inputs, and text token rules. It speeds up engineering cycles, maintains visual consistency, and makes UI updates easy to execute.",
  },
  {
    q: "How do you handle dashboards with massive datasets?",
    a: "We prioritize clean spacing, use collapsible filtering drawers, establish visual font sizes, and create responsive table elements to ensure complex statistics remain readable and easy to navigate.",
  },
  {
    q: "Do you create interactive app prototypes?",
    a: "Yes, we construct clickable prototypes in Figma that simulate swipe, tap, and transition gestures, allowing you to evaluate user flows before development begins.",
  },
  {
    q: "How does app UI/UX design decrease development costs?",
    a: "Fixing layout errors and flow issues on Figma canvases is significantly faster and less expensive than changing front-end code once it has been fully built.",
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
export default function ApplicationDesignPage() {
  return (
    <div className="bg-black text-white font-sans">
      {/* ══════════════ 1. HERO SECTION ══════════════ */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Hero Text */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-8 tracking-tight">
              Application Design
            </h1>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
              We craft interfaces for web and mobile software application ecosystems. Our focus is to deliver streamlined data dashboards, touch-optimized user flows, and intuitive navigation systems that reduce learning curves and increase task completion speeds.
            </p>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8">
              Whether designing enterprise SaaS portals or consumer mobile apps, we prioritize layout ergonomics, screen state transitions, and interactive components. Our Figma systems align directly with Apple HIG and Google Material Design principles.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center bg-[#b30d29] hover:bg-red-700 transition text-white px-6 py-3 rounded-xl text-sm font-semibold"
            >
              Design Your Application →
            </Link>
          </div>

          {/* Right Hero Image */}
          <div className="flex justify-center">
            <Image
              src="/assets/images/service/uiux-app-showcase.png"
              alt="SaaS & Mobile Application Design Mockups"
              width={600}
              height={375}
              className="w-full max-w-xl h-auto object-contain rounded-2xl border border-white/10 shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* ══════════════ 2. HOW APPLICATION DESIGN WORKS & KEY FEATURES ══════════════ */}
      <section className="bg-white text-black py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
          {/* Top Title & Subtitle */}
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-4 tracking-tight">
              How Our <span className="text-[#b30d29]">Application Design Process</span> Works
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              We compile ergonomic component grids to guarantee fast onboarding sequences and high user adoption.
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
                App Layout Features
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
                alt="Application Component Library & Figma Flows"
                width={600}
                height={375}
                className="w-full h-auto object-contain rounded-2xl border border-gray-200/80 shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 3. WHY APP DESIGN IS ESSENTIAL FOR BUSINESS GROWTH ══════════════ */}
      <section className="py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
              Why <span className="text-[#b30d29]">Ergonomic App UI</span>
              <br />
              Drives Sustained Product Adoption
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-xl">
              Software is only as good as its usability. Designing clear dashboards, readable text sizing, and quick-access menu lists cuts training costs, reduces user drop-off, and creates high customer satisfaction indices.
            </p>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="bg-white p-4 rounded-2xl border border-white/10 w-full max-w-lg shadow-2xl">
              <Image
                src="/assets/images/protfolio/protfolio5.png"
                alt="Ergonomic Mobile Application UI Flows"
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
                src="/assets/images/service/web/web-about-light.jpg"
                alt="Secure app interfaces layouts"
                width={640}
                height={360}
                className="w-full h-auto rounded-2xl object-cover border border-gray-200/80 shadow-sm"
              />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-6 leading-tight">
                Enterprise-Ready <span className="text-[#b30d29]">&amp; Secure</span> Interface Architecture
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                We design robust component layouts that make it easy for frontend engineers to integrate secure credentials, complex filtering systems, and real-time database listings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ APP DESIGN TOOLS STACK ══════════════ */}
      <ServiceTechStack
        titlePrefix="App UI/UX"
        titleColored="Tools & Stack"
        titleSuffix="We Use"
        subtitle="Mobile & SaaS prototyping platforms paired cleanly with native iOS, Android, Flutter, and React Native engineering ecosystems."
        items={[
          "figma",
          "adobexd",
          "photoshop",
          "illustrator",
          "framer",
          "flutter",
          "react-native",
          "ios",
          "android",
          "react",
          "tailwind",
          "typescript",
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
              Learn about our app workflow wireframes, clickable mockups, and layout testing procedures.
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
              Application Design Specifications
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
              Design an Application Interface That Users Love to Interact With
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
              src="/assets/images/service/app/mobile-showcase-hero.png"
              alt="Mobile Application Interface Design"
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
