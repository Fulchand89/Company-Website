"use client";

import { imageBackground } from "@/lib/image-url";
import Image from "@/components/SiteImage";
import Link from "next/link";
import { useState } from "react";
import ServiceTechStack from "@/components/ServiceTechStack";

/* ─────────────────────────────────────────────
   Process Steps (How We Work)
───────────────────────────────────────────── */
const steps = [
  {
    num: "01",
    title: "Discovery & Architecture",
    bullets: ["Technical scope mapping", "Database & API strategy", "Tech stack selection"],
  },
  {
    num: "02",
    title: "UI/UX & Wireframing",
    bullets: ["Responsive prototype design", "User journey mapping", "Design system setup"],
  },
  {
    num: "03",
    title: "Full-Stack Development",
    bullets: ["Clean modular coding", "REST/GraphQL API integration", "Security & caching setup"],
  },
  {
    num: "04",
    title: "QA & Cloud Launch",
    bullets: ["Core Web Vitals tuning", "Cross-browser testing", "Automated deployment"],
  },
];

/* ─────────────────────────────────────────────
   Key Features / Benefits
───────────────────────────────────────────── */
const features = [
  "Robust, scalable architecture capable of handling high traffic loads and concurrent users.",
  "SEO-optimized codebase to improve search engine rankings, indexing speed, and organic visibility.",
  "Seamless integration with third-party APIs, CRM engines, and payment gateways.",
  "Responsive, mobile-first design ensuring flawless performance across all screen sizes.",
];

/* ─────────────────────────────────────────────
   Web Services Directory (Frontend, Backend, CMS & E-Commerce)
───────────────────────────────────────────── */
const webGroups = [
  {
    heading: "Frontend Technologies",
    sub: "Interactive SPAs, SSR web platforms, and reusable component architectures.",
    items: [
      { title: "React.js Development", desc: "Component-based SPAs, virtual DOM speed & dynamic UI.", href: "/service/web/react" },
      { title: "Vue.js Development", desc: "Lightweight reactive interfaces & progressive web apps.", href: "/service/web/vue" },
      { title: "Angular Development", desc: "Structured TypeScript enterprise apps & Angular 17+ SPAs.", href: "/service/web/angular" },
      { title: "Next.js (React SSR)", desc: "Server-side rendering, SSG & SEO-optimized React platforms.", href: "/service/web/nextjs" },
    ],
  },
  {
    heading: "Backend & Full-Stack Engineering",
    sub: "High-concurrency APIs, microservices, and database-driven server systems.",
    items: [
      { title: "Node.js Development", desc: "Non-blocking event-driven backends & real-time services.", href: "/service/web/nodejs" },
      { title: "Express.js Development", desc: "Lightweight middleware routing & fast RESTful APIs.", href: "/service/web/expressjs" },
      { title: "PHP Development", desc: "Database-driven web portals, OOP modules & API layers.", href: "/service/web/php" },
      { title: "Python Web Development", desc: "Django, Flask & FastAPI backends for complex workflows.", href: "/service/web/python" },
      { title: "REST APIs & Integrations", desc: "Stateless API architecture, webhooks & system connectivity.", href: "/service/web/rest-apis" },
      { title: "Java Enterprise Systems", desc: "Multithreaded Spring Boot & enterprise web platforms.", href: "/service/app/java" },
      { title: "Laravel Development", desc: "Enterprise PHP MVC apps, Sanctum APIs & Horizon queues.", href: "/service/web/laravel" },
      { title: "ASP.NET Core & C#", desc: "Secure Microsoft .NET 8 backends & Azure microservices.", href: "/service/web/dotnet" },
      { title: "MERN Stack Platforms", desc: "Full-stack MongoDB, Express, React & Node applications.", href: "/service/web/mern" },
    ],
  },
  {
    heading: "CMS & E-Commerce Platforms",
    sub: "Conversion-focused online storefronts, custom themes, plugins, and payment sync.",
    items: [
      { title: "WordPress Development", desc: "Custom themes, plugins, WooCommerce & SEO-ready CMS.", href: "/service/web/wordpress" },
      { title: "Shopify & Shopify Plus", desc: "Custom Liquid themes, private apps & store migrations.", href: "/service/web/shopify" },
      { title: "WooCommerce Stores", desc: "Flexible WordPress online stores, plugins & payment sync.", href: "/service/web/woocommerce" },
      { title: "Magento Development", desc: "Large-catalog stores, custom extensions & migrations.", href: "/service/web/magento" },
      { title: "BigCommerce Solutions", desc: "API-first B2B storefronts & headless open-SaaS commerce.", href: "/service/web/bigcommerce" },
      { title: "PrestaShop Stores", desc: "Open-source multi-language & multi-currency online stores.", href: "/service/web/prestashop" },
    ],
  },
];

/* ─────────────────────────────────────────────
   Why Choose Us Left Items
───────────────────────────────────────────── */
const whyItems = [
  {
    title: "Expert Web Engineers",
    desc: "Investing in custom website development allows you to create a unique, high-performance web platform tailored specifically to your business operations and security standards.",
  },
  {
    title: "Modern Tech Architecture",
    desc: "We leverage cutting-edge frameworks like React, Next.js, Angular, Node.js, Python, and Laravel to deliver blazingly fast page load speeds and seamless user experiences.",
  },
  {
    title: "Ironclad Security & SEO",
    desc: "Every website we engineer is built with strict OWASP security guidelines, SSL encryption, optimized meta structures, and fast server-side execution.",
  },
];

/* ─────────────────────────────────────────────
   Tech Stack Grid Icons (18 web technologies)
───────────────────────────────────────────── */
const techLogos = [
  "react",
  "nextjs",
  "angular",
  "vue",
  "typescript",
  "nodejs",
  "express",
  "rest-api",
  "laravel",
  "php",
  "python",
  "java",
  "wordpress",
  "shopify",
  "woocommerce",
  "magento",
  "postgresql",
  "mongodb",
];

/* ─────────────────────────────────────────────
   FAQs
───────────────────────────────────────────── */
const faqs = [
  {
    q: "What technologies do you use for website development?",
    a: "We build custom websites using modern technologies including React.js, Next.js, Vue.js, Angular, Node.js, Express.js, Python (Django/Flask/FastAPI), PHP (Laravel), Java, .NET, and e-commerce/CMS platforms like WordPress, Shopify, WooCommerce, Magento, BigCommerce, and PrestaShop.",
  },
  {
    q: "How long does it take to build a custom website?",
    a: "A standard corporate website typically takes 3–6 weeks. Complex web applications, SaaS platforms, or multi-feature eCommerce systems can take 8–16 weeks. We provide a detailed project roadmap after the discovery phase.",
  },
  {
    q: "Will my website be SEO-friendly from day one?",
    a: "Yes. Every website we build includes clean semantic HTML, optimized meta tags, structured schema markup, fast page load speeds, mobile-first responsiveness, and canonical link configurations aligned with Google's Core Web Vitals.",
  },
  {
    q: "Can you redesign my existing website without losing SEO rankings?",
    a: "Absolutely. We perform a thorough pre-redesign SEO audit, preserve existing URL structures or set up 301 redirects, migrate all on-page metadata, and monitor search console post-launch to protect your organic rankings.",
  },
  {
    q: "Do you provide website maintenance and security support after launch?",
    a: "Yes. We offer continuous maintenance packages covering security updates, server patching, database performance tuning, bug fixes, uptime monitoring, and feature additions to keep your platform operating smoothly.",
  },
  {
    q: "Can you build web applications capable of handling high traffic spikes?",
    a: "Yes. We architect websites using auto-scaling cloud infrastructure, CDN caching, Redis sessions, and database query optimization to maintain top performance during heavy traffic events.",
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
   Page Component
───────────────────────────────────────────── */
export default function WebsiteDevelopmentPage() {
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
                Custom Website{" "}
                <span className="text-[#b30d29]">Development Services</span> in
                India
              </h1>
              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed mb-5">
                At Gupta Tech Web, we engineer fast, secure, scalable, and responsive web platforms tailored to elevate your business presence and drive digital conversions.
              </p>
              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
                Whether you need a corporate business site, custom web application, REST API backend, or high-converting e-commerce store, our engineering team crafts web solutions that combine modern UX design with powerful server performance.
              </p>
            </div>

            {/* Right Hero Image */}
            <div className="flex justify-center">
              <Image
                src="/assets/images/service/web/web-hero.jpg"
                alt="Custom Website Development Services in India"
                width={640}
                height={360}
                className="w-full max-w-xl h-auto object-cover rounded-2xl border border-white/10 shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 2. WHAT IS WEBSITE DEVELOPMENT ══════════════ */}
      <section className="bg-white py-16 lg:py-20 px-6 lg:px-10 text-black">
        <div className="max-w-7xl mx-auto w-full">
          {/* Top Row: Description */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="flex justify-center">
              <Image
                src="/assets/images/service/web/web-about-light.jpg"
                alt="Custom Web Engineering Solutions"
                width={640}
                height={360}
                className="w-full h-auto rounded-2xl object-cover border border-gray-200/80 shadow-sm"
              />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#111827] mb-6 leading-tight">
                What is Custom <span className="text-[#b30d29]">Website Development</span> &amp; Why Your Business Needs It
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-4">
                Custom website development involves engineering web platforms built ground-up to match your precise commercial requirements, brand identity, and operational workflows rather than relying on generic, slow templates.
              </p>
              <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed">
                Developing a bespoke web solution empowers your organization with full control over user journeys, backend data integrations, performance optimization, and robust multi-layer web security.
              </p>
            </div>
          </div>

          {/* Bottom Row: Key Features Bullet Points & Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-[#111827] mb-6">
                Key Features &amp; Benefits
              </h3>
              <ul className="space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
                {features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#b30d29] font-bold text-base">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <Image
                src="/assets/images/service/web/web-features-light.jpg"
                alt="Website Development Features"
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
              We combine agile project management, clean code practices, and modern cloud deployment strategies to turn complex web requirements into high-performing digital applications.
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

      {/* ══════════════ 4. FULL WEB ENGINEERING & CMS CAPABILITIES ══════════════ */}
      <section className="bg-white py-16 lg:py-20 px-6 lg:px-10 text-black">
        <div className="max-w-7xl mx-auto w-full">
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#111827] mb-3">
              Services Offered by Our{" "}
              <span className="text-[#b30d29]">Web Development</span> Specialists
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm md:text-base max-w-3xl">
              Explore our complete frontend frameworks, backend systems, REST API services, and CMS/e-commerce platforms.
            </p>
          </div>

          <div className="space-y-12">
            {webGroups.map((group) => (
              <div key={group.heading}>
                <div className="mb-5">
                  <h3 className="text-lg sm:text-xl font-bold text-[#111827]">{group.heading}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">{group.sub}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group p-6 rounded-2xl bg-white border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:border-[#b30d29] hover:shadow-md transition flex flex-col justify-between min-h-[130px] no-underline"
                    >
                      <div>
                        <span className="font-bold text-sm text-[#111827] group-hover:text-[#b30d29] transition block mb-2">
                          {item.title}
                        </span>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#b30d29] mt-4 inline-block">
                        Explore →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ 5. POWERFUL & SCALABLE ══════════════ */}
      <section className="py-16 lg:py-20 px-6 lg:px-10 bg-black text-white">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-5">
                Powerful &amp; Scalable
                <br />
                Web Architecture
                <br />
                Solutions
              </h2>
              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                Built around Core Web Vitals, OWASP security standards, Redis caching, and auto-scaling cloud clusters so your platform handles traffic surges effortlessly.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center bg-[#b30d29] hover:bg-red-700 transition text-white px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold"
              >
                Start Your Web Project →
              </Link>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Image
                src="/assets/images/service/web/web-scalable-dark.jpg"
                alt="Powerful & Scalable Web Solutions"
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
            Why choose <span className="text-[#b30d29]">Gupta Tech Web</span>
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-10 max-w-4xl">
            Gupta Tech Web delivers high-performance, secure, and future-ready web applications engineered to accelerate business expansion and maximize your return on investment.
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
                Enterprise Web Excellence
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                We combine technical rigor with user-centric design principles to build custom web applications that scale seamlessly with your growing user base.
              </p>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-8">
                Our full-stack engineers prioritize speed, security, and continuous delivery to give your business a decisive competitive edge online.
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
        titlePrefix="Web Tech"
        titleColored="Stack"
        titleSuffix="We Use"
        subtitle="Modern frontend frameworks, enterprise backend runtimes, CMS platforms, databases, and edge security tools."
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
                Gupta Tech Web specializes in building secure, scalable, and performance-driven web platforms designed to accelerate your business growth and maximize online success.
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
                Website Development Insights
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
            Strategic Services Designed to Transform Your Business
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center text-sm font-semibold border border-white/80 text-white hover:bg-white hover:text-black transition px-6 py-2.5 rounded-lg"
          >
            Get Our Quote →
          </Link>
        </div>
      </section>
    </>
  );
}
