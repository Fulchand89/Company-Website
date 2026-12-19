"use client";

import { imageBackground } from "@/lib/image-url";
import Image from "@/components/SiteImage";
import Link from "next/link";
import ServiceTechStack from "@/components/ServiceTechStack";
import { useState, useEffect } from "react";

/* ─────────────────────────────────────────────
   How Digital Marketing Works Steps (7 items)
   ───────────────────────────────────────────── */
const workSteps = [
  {
    icon: "👤",
    title: "Client Consultation",
    desc: "We consult with your team to review demographic metrics, conversion gaps, and specific brand positioning requirements.",
  },
  {
    icon: "🔍",
    title: "Competitor Audit",
    desc: "We inspect your direct competitors' search authority, ranking gaps, and ad creative formats to discover opportunities.",
  },
  {
    icon: "📊",
    title: "Channel Planning",
    desc: "We outline custom campaign calendars across search terms, email templates, and active social media channels.",
  },
  {
    icon: "🎯",
    title: "Content Creative",
    desc: "We produce engaging copy hooks, ad graphics, and high-impact visual banners tailored for each target platform.",
  },
  {
    icon: "⚙️",
    title: "Campaign Setup",
    desc: "We configure optimized ad accounts, tracking pixels, remarketing parameters, and custom target audiences.",
  },
  {
    icon: "📈",
    title: "Performance Tuning",
    desc: "We run continuous A/B tests on landing pages, text variations, and bids to lower acquisition cost and raise CTR.",
  },
  {
    icon: "📊",
    title: "Analytics Review",
    desc: "We compile transparent monthly growth dashboards detailing leads, conversions, and returns on ad spend.",
  },
];

/* ─────────────────────────────────────────────
   Key Features / Benefits
   ───────────────────────────────────────────── */
const features = [
  "Unified Multi-Channel Promotion Strategy Development",
  "Deep Target Audience Demographics & Behavioral Analysis",
  "Performance Campaign Setup with High ROAS Focus",
  "Conversion-Rate-Optimized Landing Page Design Guidance",
  "High-Engagement Social Creative Assets and Copywriting",
  "Advanced Search Engine Visibility & Local Map Listings",
  "Transparent Custom Performance Tracking & Analytics Dashboards",
  "High-Intent Lead Acquisition & Conversion Funnel Setup",
  "Dynamic Remarks Retargeting & Custom Audiences Configuration",
  "Detailed Search Audit & Web Authority Planning",
];

const marketingChannels = [
  {
    title: "Search Engine Optimization (SEO)",
    desc: "Comprehensive organic search strategy combining keyword research, authoritative content clusters, and search visibility growth.",
  },
  {
    title: "Technical SEO",
    desc: "Core Web Vitals tuning, crawlability fixes, XML sitemaps, canonical hygiene, and structured schema markup for clean indexing.",
  },
  {
    title: "On-Page SEO",
    desc: "Semantic heading structure, search-intent meta optimization, internal linking, and high-converting page copy alignment.",
  },
  {
    title: "Google Analytics & Tag Manager",
    desc: "End-to-end GA4 event telemetry, GTM container deployment, conversion goal tracking, and attribution dashboards.",
  },
  {
    title: "Social Media Marketing",
    desc: "Consistent creative calendars, short-form storytelling, and targeted community campaigns across LinkedIn, Instagram, and X.",
  },
  {
    title: "Performance Marketing",
    desc: "High-intent Google Search, Shopping, and Meta retargeting campaigns calibrated for lower CPA and measurable ROAS.",
  },
  {
    title: "Content Marketing",
    desc: "Search-aligned landing pages, editorial blogs, and lead magnets crafted to educate buyers and build domain authority.",
  },
  {
    title: "Conversion Rate Optimization",
    desc: "Landing page A/B testing, heatmap diagnostics, and funnel refinements that turn existing traffic into qualified leads.",
  },
];

/* ─────────────────────────────────────────────
   Blogs Section Cards
   ───────────────────────────────────────────── */
const STATIC_BLOGS = [
  {
    img: "/assets/images/hero/blog-img1.png",
    category: "Inspiration",
    title: "8 Creative Ways to Repurpose Your Webinar Content",
  },
  {
    img: "/assets/images/hero/blog-img2.png",
    category: "Inspiration",
    title: "Why Webinars Are the #1 Lead Generation Marketing Strategy You May Not Be Thinking About",
  },
  {
    img: "/assets/images/hero/blog-img3.png",
    category: "Inspiration",
    title: "How to Drive Qualified Pipeline and Enable Sales After Your Webinar Wraps",
  },
];

/* ─────────────────────────────────────────────
   FAQs
   ───────────────────────────────────────────── */
const faqs = [
  {
    q: "What services are included in your full-scale marketing package?",
    a: "Our packages coordinate multiple conversion vectors: search engine optimization, Google Ads (PPC), Facebook/Instagram ads, custom copywriting, audience remarketing, and visual banner design.",
  },
  {
    q: "How do you define the success of a marketing campaign?",
    a: "We map success using concrete KPIs: cost per acquisition (CPA), return on ad spend (ROAS), click-through rates (CTR), monthly organic impressions, and overall sales conversions.",
  },
  {
    q: "Do you provide custom analytics reporting?",
    a: "Yes. Every client receives a custom monthly performance dashboard showing where traffic originated, which ads converted, search query ranking trends, and budget spending details.",
  },
  {
    q: "Can digital marketing improve foot traffic for a local store?",
    a: "Yes. By optimizing your Google Business listing, establishing local directory citations, and deploying location-targeted ads, we drive calls and foot traffic from nearby buyers.",
  },
  {
    q: "How do we allocate advertising budget across platforms?",
    a: "We review your audience demographics to identify where your target buyers spend most of their time (e.g., search queries vs. social grids) and balance the budget accordingly.",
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
export default function DigitalMarketingPage() {
  const [blogs, setBlogs] = useState(STATIC_BLOGS);

  useEffect(() => {
    async function fetchDynamicBlogs() {
      try {
        const res = await fetch("/api/blog?page=1&limit=3");
        if (res.ok) {
          const data = await res.json();
          if (data.data && data.data.length > 0) {
            setBlogs(data.data);
          }
        }
      } catch (err) {
        console.error("Failed to fetch dynamic blogs:", err);
      }
    }
    fetchDynamicBlogs();
  }, []);

  return (
    <div className="bg-black text-white font-sans">
      {/* ══════════════ 1. HERO SECTION ══════════════ */}
      <section
        className="relative min-h-[480px] bg-cover bg-center bg-no-repeat text-white pt-32 pb-16 lg:pt-36 lg:pb-20 px-6 lg:px-10 flex items-center justify-center text-center"
        style={{ backgroundImage: imageBackground("/assets/images/about/bottom-card.webp") }}
      >
        <div className="absolute inset-0 bg-black/85" />

        <div className="relative z-10 max-w-4xl mx-auto w-full">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight tracking-tight">
            Digital Marketing &amp; Brand Growth
          </h1>
          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-3xl mx-auto font-normal mb-8">
            In the modern digital landscape, your audience is active across multiple networks, search platforms, and content hubs. At Gupta Tech Web, we deploy comprehensive, data-driven digital marketing campaigns that capture interest, generate high-quality leads, and expand your brand presence.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center bg-[#b30d29] hover:bg-red-700 transition text-white px-7 py-3 rounded-xl text-sm font-semibold"
          >
            Request Free Marketing Audit →
          </Link>
        </div>
      </section>

      {/* ══════════════ 2. OUR APPROACH & KEY FEATURES ══════════════ */}
      <section className="bg-white text-black py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
          {/* Top Row: Dashboards Image & Description */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="flex justify-center">
              <Image
                src="/assets/images/service/digital-marketing-strategy.png"
                alt="Data-Driven Digital Marketing & SEO Growth Strategy"
                width={600}
                height={375}
                className="w-full h-auto rounded-2xl object-contain border border-gray-200/80 shadow-sm"
              />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#111827] mb-6 leading-tight">
                Our Strategy for <span className="text-[#b30d29]">Accelerating Brand Impact</span> Online
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4">
                Digital marketing is where your customers discover, engage, and connect with your brand—and Gupta Tech Web helps your business build a strong digital presence that drives meaningful results.
              </p>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                As a leading digital marketing agency, we create customized strategies that align with your business goals. From SEO and content marketing to paid advertising and social media campaigns, our experts develop data-driven strategies that attract your audience, generate leads, and inspire action.
              </p>
            </div>
          </div>

          {/* Bottom Row: Key Features Bullet Points & Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-extrabold text-[#111827] mb-6">
                Key Marketing Offerings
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
                src="/assets/images/service/seo-analytics-light.jpg"
                alt="SEO Analytics & Technical Audit Dashboard"
                width={640}
                height={360}
                className="w-full h-auto rounded-2xl object-cover border border-gray-200/80 shadow-sm"
              />
            </div>
          </div>

          {/* Core Digital Marketing Channels */}
          <div className="mt-16 pt-12 border-t border-gray-200">
            <h3 className="text-2xl font-extrabold text-[#111827] mb-3">
              Core Digital Marketing Channels We Manage
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm max-w-3xl mb-8">
              Integrated growth campaigns connecting organic search authority, paid media, and landing page conversion optimization.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {marketingChannels.map((ch) => (
                <div key={ch.title} className="p-6 rounded-2xl bg-gray-50 border border-gray-200/80 shadow-sm">
                  <h4 className="font-bold text-base text-[#111827] mb-2">{ch.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{ch.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 3. HOW IT WORKS ══════════════ */}
      <section className="py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            How Our <span className="text-[#b30d29]">Digital Marketing</span> Works
          </h2>
          <p className="text-gray-400 mt-4 max-w-3xl mx-auto text-xs sm:text-sm leading-relaxed">
            We map out high-performing customer acquisition journeys across search, paid networks, and organic channels to ensure your brand scales sustainably.
          </p>
        </div>

        {/* Top Row: 4 Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {workSteps.slice(0, 4).map((step, i) => (
            <div
              key={i}
              className="bg-[#111113] border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="text-[#b30d29] text-2xl mb-3">{step.icon}</div>
                <h3 className="text-white text-base font-bold mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row: 3 Steps centered */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {workSteps.slice(4, 7).map((step, i) => (
            <div
              key={i}
              className="bg-[#111113] border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="text-[#b30d29] text-2xl mb-3">{step.icon}</div>
                <h3 className="text-white text-base font-bold mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* ══════════════ 4. DIGITAL MARKETING BENEFITS ══════════════ */}
      <section className="bg-white text-black py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#111827] mb-2">
                  Increased Online Reach
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  Strengthen your online presence and make your brand visible across search engines, social media, and other digital platforms.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#111827] mb-2">
                  Data-Driven ROI
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  Our analytics systems track every lead, click, and conversion, allowing you to maximize marketing budgets and generate a high return on investment.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#111827] mb-2">
                  Targeted Conversion Funnels
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  Connect with potential customers through targeted campaigns, engaging content, and PPC bidding frameworks optimized specifically for your demographic brackets.
                </p>
              </div>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <Image
                src="/assets/images/service/seo-bg.png"
                alt="Digital Marketing Benefits"
                width={550}
                height={380}
                className="w-full h-auto rounded-2xl object-cover border border-gray-100 shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ MARKETING PLATFORMS & TOOLS WE USE ══════════════ */}
      <ServiceTechStack
        titlePrefix="Marketing"
        titleColored="Tools & Platforms"
        titleSuffix="We Use"
        subtitle="Analytics suites, technical SEO crawlers, paid acquisition networks, and CMS integrations we use to drive measurable ROI."
        items={[
          "ga4",
          "google-ads",
          "search-console",
          "gtm",
          "semrush",
          "ahrefs",
          "meta-ads",
          "linkedin-ads",
          "hubspot",
          "wordpress",
          "shopify",
          "cloudflare",
        ]}
      />

      {/* ══════════════ 5. BLOG SECTION ══════════════ */}
      <section className="py-16 lg:py-20 px-6 lg:px-10 bg-[#0c0e14] border-t border-white/10">
        <div className="max-w-7xl mx-auto w-full">
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold mb-3">Blog</h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-3xl leading-relaxed">
            We share regular tips, case studies, and insights from our digital marketing research to keep your brand informed and competitive in search ranks and social grids.
          </p>
        </div>

        {/* 3 Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {blogs.map((b, i) => (
            <div key={b.id || i} className="bg-[#111113] rounded-2xl overflow-hidden border border-white/10 flex flex-col justify-between p-2">
              <div className="relative h-52 w-full rounded-xl overflow-hidden bg-gray-800 mb-3">
                {b.img && (
                  <Image
                    src={b.img}
                    alt={b.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="p-3 flex flex-col justify-between flex-1">
                <div>
                  <span className="text-gray-400 text-xs font-medium block mb-2">
                    {b.category}
                  </span>
                  <h3 className="text-white text-sm font-bold leading-snug mb-4 line-clamp-2">
                    {b.title}
                  </h3>
                </div>
                <Link
                  href={b.slug || b.id ? `/blog/${b.slug || b.id}` : "/blog"}
                  className="text-xs text-[#b30d29] hover:underline font-semibold"
                >
                  Read
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <Link
            href="/blog"
            className="inline-flex items-center text-xs font-medium border border-white/30 text-white hover:border-[#b30d29] hover:text-[#b30d29] transition px-6 py-2.5 rounded-lg"
          >
            Read More →
          </Link>
        </div>
        </div>
      </section>

      {/* ══════════════ 6. FAQ ══════════════ */}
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
              Learn how we plan campaigns, allocate ad spend, build search rankings, and report monthly ROI statistics.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center text-xs font-semibold border border-gray-300 text-gray-800 hover:border-[#b30d29] hover:text-[#b30d29] hover:bg-gray-50 transition px-6 py-2.5 rounded-lg"
            >
              Contact us →
            </Link>
          </div>

          {/* Right Column Accordion */}
          <div className="lg:col-span-2">
            <h5 className="text-[#b30d29] font-semibold mb-6 text-sm">
              Digital Marketing Strategies
            </h5>
            {faqs.map((faq, i) => (
              <FaqItem key={i} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ 7. STRATEGIC CTA BANNER ══════════════ */}
      <section
        className="relative min-h-[280px] flex items-center bg-cover bg-center text-white overflow-hidden py-16 lg:py-20 px-6 lg:px-10"
        style={{ backgroundImage: imageBackground("/assets/images/service/bottom-bg.webp") }}
      >
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl font-bold max-w-xl mb-6 leading-tight">
            Ready to Scale Organic Traffic &amp; Qualified Leads?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center text-sm font-semibold border border-white/80 text-white hover:bg-white hover:text-black transition px-6 py-2.5 rounded-lg"
          >
            Get Our Growth Plan →
          </Link>
        </div>
      </section>
    </div>
  );
}
