"use client";

import Image from "@/components/SiteImage";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ServiceTechStack from "@/components/ServiceTechStack";
import { useState } from "react";
import {
  Smartphone,
  Globe,
  Code2,
  Server,
  ShoppingBag,
  Database,
  BrainCircuit,
  Palette,
  TrendingUp,
  PlugZap,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Rocket,
} from "lucide-react";

/* ────────────────────────────────────────────────────────────
   Top Quick-Nav Service Pillars (4 Columns beside Stats)
──────────────────────────────────────────────────────────── */

const servicePillars = [
  {
    color: "#0d6efd",
    title: "Mobile Development",
    href: "/service/app",
    items: [
      { label: "Flutter App Development", href: "/service/app/flutter" },
      { label: "React Native", href: "/service/app/react-native" },
      { label: "Android (Kotlin / Java)", href: "/service/app/android" },
      { label: "iOS (Swift)", href: "/service/app/ios" },
      { label: "Machine Learning", href: "/service/app/machine-learning" },
      { label: "Java Development", href: "/service/app/java" },
    ],
  },
  {
    color: "#0d6efd",
    title: "Frontend & Backend Web",
    href: "/service/web",
    items: [
      { label: "React.js Development", href: "/service/web/react" },
      { label: "Vue.js Development", href: "/service/web/vue" },
      { label: "Angular Development", href: "/service/web/angular" },
      { label: "Next.js (React SSR)", href: "/service/web/nextjs" },
      { label: "Node.js & Express.js", href: "/service/web/nodejs" },
      { label: "PHP & Laravel", href: "/service/web/php" },
      { label: "Python & REST APIs", href: "/service/web/python" },
      { label: "DOT NET & MERN Stack", href: "/service/web/mern" },
    ],
  },
  {
    color: "#b30d29",
    title: "CMS & E-Commerce",
    href: "/service/web",
    items: [
      { label: "WordPress Development", href: "/service/web/wordpress" },
      { label: "Shopify Development", href: "/service/web/shopify" },
      { label: "WooCommerce Stores", href: "/service/web/woocommerce" },
      { label: "Magento Development", href: "/service/web/magento" },
      { label: "BigCommerce Solutions", href: "/service/web/bigcommerce" },
      { label: "PrestaShop Stores", href: "/service/web/prestashop" },
    ],
  },
  {
    color: "#b30d29",
    title: "UI/UX, AI & Growth",
    href: "/service/ui-ux",
    items: [
      { label: "UI/UX Design Systems", href: "/service/ui-ux" },
      { label: "Website & App Design", href: "/service/ui-ux/website-design" },
      { label: "Responsive Design", href: "/service/ui-ux/responsive-design" },
      { label: "SEO & Technical SEO", href: "/service/digital-marketing" },
      { label: "Performance Marketing", href: "/service/digital-marketing" },
      { label: "AI & Automation", href: "/service/app/machine-learning" },
    ],
  },
];

/* ────────────────────────────────────────────────────────────
   All 9 Service Categories From Company Service Sheet
──────────────────────────────────────────────────────────── */

const coreCategories = [
  {
    color: "#38bdf8",
    title: "Frontend Technologies",
    href: "/service/web/react",
    icon: Code2,
    showcaseImg: "/assets/images/service/web/react-hero.jpg",
    desc: "Fast, interactive user interfaces, SPAs, and SEO-friendly SSR web platforms engineered with modern JavaScript frameworks.",
    items: [
      { label: "React.js", href: "/service/web/react" },
      { label: "Vue.js", href: "/service/web/vue" },
      { label: "Angular", href: "/service/web/angular" },
      { label: "Next.js (React SSR)", href: "/service/web/nextjs" },
    ],
  },
  {
    color: "#5fa04e",
    title: "Backend Development",
    href: "/service/web/nodejs",
    icon: Server,
    showcaseImg: "/assets/images/service/web/nodejs-hero.jpg",
    desc: "High-concurrency server engines, microservices, and secure RESTful APIs tailored for reliability and enterprise scale.",
    items: [
      { label: "Node.js", href: "/service/web/nodejs" },
      { label: "Express.js", href: "/service/web/expressjs" },
      { label: "PHP", href: "/service/web/php" },
      { label: "Python", href: "/service/web/python" },
      { label: "REST APIs", href: "/service/web/rest-apis" },
      { label: "Java", href: "/service/app/java" },
      { label: "Laravel", href: "/service/web/laravel" },
      { label: ".NET & C#", href: "/service/web/dotnet" },
      { label: "MERN Stack", href: "/service/web/mern" },
    ],
  },
  {
    color: "#b30d29",
    title: "CMS & E-Commerce Platforms",
    href: "/service/web/shopify",
    icon: ShoppingBag,
    showcaseImg: "/assets/images/service/web/ecommerce-scalable-dark.jpg",
    desc: "Conversion-focused online storefronts, custom themes, plugin extensions, secure payment flows, and store migrations.",
    items: [
      { label: "WordPress", href: "/service/web/wordpress" },
      { label: "Shopify", href: "/service/web/shopify" },
      { label: "WooCommerce", href: "/service/web/woocommerce" },
      { label: "Magento", href: "/service/web/magento" },
      { label: "BigCommerce", href: "/service/web/bigcommerce" },
      { label: "PrestaShop", href: "/service/web/prestashop" },
    ],
  },
  {
    color: "#0d6efd",
    title: "Mobile App Development",
    href: "/service/app",
    icon: Smartphone,
    showcaseImg: "/assets/images/service/app/mobile-showcase-hero.png",
    desc: "Native iOS, Android, and cross-platform Flutter or React Native applications engineered for speed and offline reliability.",
    items: [
      { label: "Flutter", href: "/service/app/flutter" },
      { label: "React Native", href: "/service/app/react-native" },
      { label: "Android (Kotlin / Java)", href: "/service/app/android" },
      { label: "iOS (Swift)", href: "/service/app/ios" },
    ],
  },
  {
    color: "#3b82f6",
    title: "Database Technologies",
    href: "/service/web/nodejs",
    icon: Database,
    showcaseImg: "/assets/images/service/database-cloud-hero.jpg",
    desc: "Normalized relational schemas, high-throughput NoSQL document stores, indexing, replication, and cloud query tuning.",
    items: [
      { label: "MySQL", href: "/service/web/php" },
      { label: "PostgreSQL", href: "/service/web/python" },
      { label: "MongoDB", href: "/service/web/mern" },
    ],
  },
  {
    color: "#a855f7",
    title: "AI & Automation",
    href: "/service/app/machine-learning",
    icon: BrainCircuit,
    showcaseImg: "/assets/images/service/ai-automation-hero.jpg",
    desc: "Intelligent chatbots, generative AI workflows, OpenAI API integrations, NLP pipelines, and predictive ML systems.",
    items: [
      { label: "Artificial Intelligence", href: "/service/app/machine-learning" },
      { label: "Machine Learning", href: "/service/app/machine-learning" },
      { label: "Generative AI", href: "/service/app/machine-learning" },
      { label: "Chatbot Development", href: "/service/app/machine-learning" },
      { label: "NLP (Natural Language Processing)", href: "/service/app/machine-learning" },
      { label: "OpenAI APIs", href: "/service/web/python" },
      { label: "AI Automation Tools", href: "/service/web/python" },
    ],
  },
  {
    color: "#b30d29",
    title: "Digital Marketing & SEO",
    href: "/service/digital-marketing",
    icon: TrendingUp,
    showcaseImg: "/assets/images/service/digital-marketing-strategy.png",
    desc: "Technical & on-page SEO, analytics telemetry, paid search & social campaigns built for measurable lead growth.",
    items: [
      { label: "Search Engine Optimization (SEO)", href: "/service/digital-marketing" },
      { label: "Technical SEO", href: "/service/digital-marketing" },
      { label: "On-Page SEO", href: "/service/digital-marketing" },
      { label: "Google Analytics", href: "/service/digital-marketing" },
      { label: "Google Tag Manager", href: "/service/digital-marketing" },
      { label: "Social Media Marketing", href: "/service/digital-marketing" },
      { label: "Performance Marketing", href: "/service/digital-marketing" },
      { label: "Content Marketing", href: "/service/digital-marketing" },
    ],
  },
  {
    color: "#f59e0b",
    title: "Integration & Tools",
    href: "/service/web/rest-apis",
    icon: PlugZap,
    showcaseImg: "/assets/images/service/web/web-scalable-dark.jpg",
    desc: "Reliable third-party connectivity unifying payment gateways, CRM systems, custom REST APIs, and event webhooks.",
    items: [
      { label: "Payment Gateway Integration", href: "/service/web/rest-apis" },
      { label: "API Integration", href: "/service/web/rest-apis" },
      { label: "CRM Integration", href: "/service/web/rest-apis" },
      { label: "Webhooks", href: "/service/web/rest-apis" },
    ],
  },
  {
    color: "#b30d29",
    title: "UI/UX Design",
    href: "/service/ui-ux",
    icon: Palette,
    showcaseImg: "/assets/images/service/uiux-app-showcase.png",
    desc: "User research, interactive Figma & Adobe XD prototypes, reusable design systems, and responsive interfaces built to convert.",
    items: [
      { label: "Figma", href: "/service/ui-ux" },
      { label: "Adobe XD", href: "/service/ui-ux" },
      { label: "Wireframing", href: "/service/ui-ux/website-design" },
      { label: "Prototyping", href: "/service/ui-ux/application-design" },
      { label: "User Experience Design", href: "/service/ui-ux/responsive-design" },
    ],
  },
];

const deliveryProcess = [
  {
    num: "01",
    title: "Discovery & Technical Roadmap",
    desc: "We align product scope, user journeys, database architecture, and sprint milestones before writing production code.",
    icon: Layers,
  },
  {
    num: "02",
    title: "UI/UX Design & Prototyping",
    desc: "Interactive Figma wireframes and modular component libraries let stakeholders validate flows early and prevent rework.",
    icon: Palette,
  },
  {
    num: "03",
    title: "Agile Engineering & Security QA",
    desc: "Clean, version-controlled sprints paired with automated API checks, OWASP security reviews, and performance tuning.",
    icon: ShieldCheck,
  },
  {
    num: "04",
    title: "Cloud Launch & Continuous Scale",
    desc: "Zero-downtime deployment to cloud infrastructure or app stores, followed by monitoring, analytics, and SLA support.",
    icon: Rocket,
  },
];

const engagementModels = [
  {
    badge: "Most Popular",
    title: "Dedicated Product Team",
    desc: "Embed our full-time engineers, UI/UX designers, and QA specialists directly into your workflow for ongoing product roadmaps.",
    bullets: ["Direct daily Slack/Jira sync", "Predictable monthly billing", "Flexible team scaling"],
  },
  {
    badge: "Fixed Timeline",
    title: "Fixed-Scope Project Delivery",
    desc: "Ideal for well-defined MVPs, corporate websites, e-commerce launches, or platform migrations with milestone sign-offs.",
    bullets: ["Guaranteed scope & budget", "Clear sprint deliverables", "Full source code ownership"],
  },
  {
    badge: "On-Demand",
    title: "Technical Staff Augmentation",
    desc: "Bridge specialized skill gaps quickly with vetted React, Next.js, Angular, Node.js, Flutter, Python, or .NET engineers.",
    bullets: ["Rapid 48-hour onboarding", "Seamless Git & CI/CD fit", "Zero recruitment overhead"],
  },
];

const serviceFaqs = [
  {
    q: "How do I know which technology stack is right for my business?",
    a: "During our initial discovery call, our solution architects review your performance goals, timeline, budget, and integration requirements to recommend the ideal stack — whether that is React/Next.js, Angular, Vue, Node.js, Python, PHP/Laravel, Shopify, or Flutter/native mobile.",
  },
  {
    q: "Do you provide end-to-end delivery from UI/UX design to deployment?",
    a: "Yes. We manage the complete lifecycle including user research, Figma prototyping, frontend and backend engineering, automated QA testing, cloud setup, App Store/Play Store publishing, and post-launch SEO.",
  },
  {
    q: "Will we own 100% of the source code and intellectual property?",
    a: "Absolutely. Upon milestone completion, you receive full ownership of the codebase, Figma design files, database schemas, and deployment documentation under NDA protection.",
  },
  {
    q: "Can you upgrade or modernize our existing website or mobile application?",
    a: "Yes. We frequently audit legacy PHP, WordPress, jQuery, Magento, or outdated mobile apps and execute phased migrations with zero data loss and SEO URL preservation.",
  },
];

function ServiceFaqItem({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-3 rounded-2xl overflow-hidden bg-gray-50 border border-gray-200/80 hover:border-gray-300 transition-all shadow-sm">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-100/70 transition"
      >
        <span>{faq.q}</span>
        <span className="ml-4 flex-shrink-0 w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center">
          <span className={`text-gray-700 text-xs transition-transform duration-300 ${open ? "rotate-180" : ""}`}>▼</span>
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

/* ────────────────────────────────────────────────────────────
   Why Choose Us
──────────────────────────────────────────────────────────── */

const whyCards = [
  {
    icon: "/assets/images/about/vision1.png",
    title: "Strategic Vision",
    text: "We align every solution with your business objectives to deliver measurable impact.",
  },
  {
    icon: "/assets/images/about/vision2.png",
    title: "Innovation & Growth",
    text: "Cutting-edge technologies and creative thinking power every project we build.",
  },
  {
    icon: "/assets/images/about/vision3.png",
    title: "Inclusive Solutions",
    text: "Accessible, scalable products designed to serve diverse users and markets.",
  },
  {
    icon: "/assets/images/about/vision4.png",
    title: "Scaling Worldwide",
    text: "From startups to enterprises, our solutions grow with your business globally.",
  },
];

/* ────────────────────────────────────────────────────────────
   Stats
──────────────────────────────────────────────────────────── */

const stats = [
  {
    num: "455+",
    label: "Web Development\nProjects",
  },
  {
    num: "200+",
    label: "App Development\nProjects",
  },
  {
    num: "150+",
    label: "Digital Marketing\nCampaigns",
  },
];

/* ────────────────────────────────────────────────────────────
   Technology Logos
──────────────────────────────────────────────────────────── */

const techLogos = [
  "react",
  "nextjs",
  "angular",
  "vue",
  "nodejs",
  "express",
  "rest-api",
  "php",
  "python",
  "java",
  "laravel",
  "wordpress",
  "shopify",
  "woocommerce",
  "magento",
  "flutter",
  "postgresql",
  "mongodb",
];

export default function ServicesPage() {
  return (
    <>
      <div className="mt-20">
        {/* ================= HERO SECTION ================= */}
        <PageHeader
          breadcrumb="Services"
          title="Our Services"
          description="We design and develop innovative digital solutions across frontend, backend, e-commerce, mobile apps, AI automation, UI/UX design, and digital growth to help businesses scale faster."
          ctaText="Get Free Consultation →"
          ctaHref="/contact"
        />

        {/* ================= STATS + SERVICE CATEGORIES ================= */}
        <section className="py-16 lg:py-20 px-6 lg:px-10 text-white">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left Stats */}
            <div className="space-y-5">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-b from-[#232324] to-[#1b1b1b] rounded-2xl p-6"
                >
                  <h2 className="text-4xl font-bold">{stat.num}</h2>
                  <p className="mt-2 text-gray-400 whitespace-pre-line">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Right Service Categories */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {servicePillars.map((cat, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-b from-[#232324] to-[#1b1b1b] rounded-2xl p-6 h-full flex flex-col"
                  >
                    <h3
                      className="font-bold text-lg mb-5"
                      style={{ color: cat.color }}
                    >
                      <Link href={cat.href} className="hover:underline">
                        {cat.title}
                      </Link>
                    </h3>

                    <ul className="space-y-3 flex-1">
                      {cat.items.map((item, i) => (
                        <li key={i}>
                          <Link
                            href={item.href}
                            className="text-gray-300 hover:text-[#b30d29] transition text-sm"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= WHAT WE DO ================= */}
        <section className="bg-white py-16 lg:py-20 px-6 lg:px-10">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div>
              <Image
                src="/assets/images/service/web/web-about-light.jpg"
                alt="Smart Digital Solutions for Business Growth"
                width={640}
                height={360}
                priority
                className="w-full h-auto rounded-3xl object-cover border border-gray-200/80 shadow-sm"
              />
            </div>

            {/* Right Content */}
            <div>
              <p className="uppercase tracking-[3px] text-[#b30d29] font-semibold text-sm mb-3">
                What We Do
              </p>

              <h2 className="text-4xl lg:text-5xl font-bold text-[#111827] leading-tight mb-6">
                Smart
                <span className="text-[#b30d29]">
                  {" "}Digital Solutions{" "}
                </span>
                for Business Growth
              </h2>

              <p className="text-gray-600 leading-8 mb-5">
                We build modern digital products that help businesses
                increase efficiency, improve customer experience,
                and accelerate growth.
              </p>

              <p className="text-gray-600 leading-8 mb-8">
                From frontend frameworks, scalable APIs, and e-commerce
                storefronts to mobile apps, AI automation, UI/UX design,
                and SEO marketing, our experienced team delivers secure
                and future-ready solutions.
              </p>

              <div className="grid grid-cols-2 gap-5 mb-8">
                <div className="bg-gray-50 rounded-xl p-5">
                  <h3 className="text-3xl font-bold text-[#b30d29]">15+</h3>
                  <p className="text-gray-600 mt-2">Years Experience</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-5">
                  <h3 className="text-3xl font-bold text-[#b30d29]">800+</h3>
                  <p className="text-gray-600 mt-2">Successful Projects</p>
                </div>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center bg-[#b30d29] hover:bg-red-700 transition text-white px-7 py-3 rounded-lg font-semibold"
              >
                Learn More →
              </Link>
            </div>
          </div>
        </section>

        {/* ================= OUR CORE SERVICES (ALL 9 CAPABILITY AREAS) ================= */}
        <section className="py-16 lg:py-20 px-6 lg:px-10 text-white">
          <div className="max-w-7xl mx-auto w-full">
            {/* Heading */}
            <div className="text-center mb-14">
              <p className="uppercase tracking-[3px] text-[#b30d29] font-semibold text-sm mb-3">
                What We Offer
              </p>

              <h2 className="text-4xl lg:text-5xl font-bold">
                Our Core Services
              </h2>

              <p className="text-gray-400 mt-5 max-w-3xl mx-auto">
                Explore our complete end-to-end technology and digital growth
                services designed for startups, growing brands, and global enterprises.
              </p>
            </div>

            {/* 9 Cards in 3x3 Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreCategories.map((cat, index) => {
                const IconComp = cat.icon;
                return (
                  <div
                    key={index}
                    className="bg-gradient-to-b from-[#232324] to-[#1b1b1b]
                    rounded-3xl p-6 flex flex-col h-full border border-white/10
                    hover:-translate-y-2 transition-all duration-300
                    hover:shadow-2xl hover:border-white/20"
                  >
                    {/* Crisp Thumbnail */}
                    <Link
                      href={cat.href}
                      className="block mb-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0d111a]"
                    >
                      <Image
                        src={cat.showcaseImg}
                        alt={cat.title}
                        width={640}
                        height={360}
                        className="w-full h-44 object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </Link>

                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-white/10 bg-black/40"
                        style={{ color: cat.color }}
                      >
                        <IconComp className="w-5 h-5" />
                      </span>
                      <h3
                        className="text-xl font-bold"
                        style={{ color: cat.color }}
                      >
                        <Link href={cat.href} className="hover:underline">
                          {cat.title}
                        </Link>
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-5">
                      {cat.desc}
                    </p>

                    {/* List */}
                    <ul className="space-y-2 flex-1">
                      {cat.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="text-[#b30d29] mt-[2px] text-xs">
                            ✔
                          </span>

                          <Link
                            href={item.href}
                            className="text-gray-300 hover:text-white transition text-sm"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    {/* Button */}
                    <Link
                      href={cat.href}
                      className="mt-7 inline-flex items-center justify-center
                      border border-[#b30d29]
                      text-[#b30d29]
                      hover:bg-[#b30d29]
                      hover:text-white
                      rounded-lg
                      py-3 font-semibold text-sm
                      transition"
                    >
                      Explore Service →
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= DELIVERY METHODOLOGY ================= */}
        <section className="py-16 lg:py-20 px-6 lg:px-10 bg-[#0b0d12] text-white border-t border-white/10">
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center mb-14">
              <p className="uppercase tracking-[3px] text-[#b30d29] font-semibold text-sm mb-3">
                How We Deliver
              </p>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Structured Engineering Process
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
                Every project follows an agile, transparent delivery lifecycle built to eliminate surprises and ensure production quality.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {deliveryProcess.map((step) => {
                const StepIcon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="bg-[#151821] border border-white/10 rounded-2xl p-6 hover:border-[#b30d29]/60 transition"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-2xl font-bold text-[#b30d29]">
                        {step.num}
                      </span>
                      <StepIcon className="w-6 h-6 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= ENGAGEMENT MODELS ================= */}
        <section className="bg-gray-50 py-16 lg:py-20 px-6 lg:px-10 text-black border-t border-gray-200/70">
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center mb-12">
              <p className="uppercase tracking-[3px] text-[#b30d29] font-semibold text-sm mb-3">
                Collaboration Options
              </p>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#111827] mb-4">
                Flexible Engagement Models
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm leading-relaxed">
                Choose the team structure that aligns best with your product stage, internal bandwidth, and release schedule.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {engagementModels.map((model) => (
                <div
                  key={model.title}
                  className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#b30d29] bg-red-50 px-3 py-1 rounded-full mb-4">
                      {model.badge}
                    </span>
                    <h3 className="text-xl font-bold text-[#111827] mb-3">
                      {model.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                      {model.desc}
                    </p>
                    <ul className="space-y-2.5 mb-8">
                      {model.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-center gap-2.5 text-sm text-gray-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#b30d29] shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center border border-[#111827] text-[#111827] hover:bg-[#b30d29] hover:border-[#b30d29] hover:text-white transition rounded-xl py-2.5 px-5 text-sm font-semibold"
                  >
                    Discuss This Model →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WHY CHOOSE US ================= */}
        <section className="bg-white py-16 lg:py-20 px-6 lg:px-10">
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center mb-14">
              <p className="uppercase tracking-[3px] text-[#b30d29] font-semibold text-sm mb-3">
                Why Choose Us
              </p>

              <h2 className="text-4xl lg:text-5xl font-bold text-[#111827]">
                Why Choose GTW?
              </h2>

              <p className="text-gray-600 mt-5 max-w-3xl mx-auto">
                We combine strategy, creativity and technology to build
                digital products that help businesses grow faster and
                achieve measurable success.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyCards.map((card, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-b from-[#232324] to-[#1b1b1b]
                  rounded-3xl p-8 text-center
                  hover:-translate-y-2
                  transition-all duration-300
                  hover:shadow-xl"
                >
                  <div className="flex justify-center mb-6">
                    <Image
                      src={card.icon}
                      alt={card.title}
                      width={60}
                      height={60}
                    />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-4">
                    {card.title}
                  </h3>

                  <p className="text-gray-400 leading-7">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= TECHNOLOGY LOGOS ================= */}
        <ServiceTechStack
          titlePrefix="Technologies"
          titleColored="& Tools"
          titleSuffix="We Use"
          subtitle="Full-stack frontend, backend, e-commerce, mobile, database, UI/UX design, and digital growth platforms our teams deliver on every engagement."
          items={techLogos}
        />

        {/* ================= SERVICE FAQS ================= */}
        <section className="w-full py-16 lg:py-20 px-6 lg:px-10 bg-white text-gray-900 border-t border-gray-100">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                FAQ&apos;s
              </h2>
              <h3 className="text-2xl font-bold text-[#b30d29] mb-3">
                Have questions?
              </h3>
              <p className="font-semibold text-gray-700 mb-3 text-sm">
                We got answers.
              </p>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-6">
                Learn how Gupta Tech Web scopes architecture, protects IP under NDA, and supports long-term product growth.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center text-xs font-semibold border border-gray-300 text-gray-800 hover:border-[#b30d29] hover:text-[#b30d29] hover:bg-gray-50 transition px-5 py-2.5 rounded-lg"
              >
                Contact us →
              </Link>
            </div>
            <div className="lg:col-span-2">
              {serviceFaqs.map((faq, i) => (
                <ServiceFaqItem key={i} faq={faq} />
              ))}
            </div>
          </div>
        </section>

        {/* ================= BOTTOM CTA ================= */}
        <section className="py-16 lg:py-20 px-6 lg:px-10 bg-[#0b0d12] text-white border-t border-white/10">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
              Ready to Launch Your Next Web, Mobile, or Digital Product?
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mb-8">
              Schedule a technical consultation with our engineers to receive an actionable roadmap, timeline, and project estimate.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center bg-[#b30d29] hover:bg-red-700 transition text-white px-8 py-3.5 rounded-xl font-semibold text-sm"
            >
              Request Free Proposal →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
