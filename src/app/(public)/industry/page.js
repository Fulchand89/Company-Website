"use client";

import Image from "@/components/SiteImage";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { IndustryIconBadge } from "@/components/IndustryIcons";
import ServiceTechStack from "@/components/ServiceTechStack";

/* ────────────────────────────────────────────────────────────
   Industries Data
──────────────────────────────────────────────────────────── */

const industries = [
  {
    title: "Healthcare",
    slug: "healthcare",
    image: "/assets/images/industry/healthcare-hero.webp",
    desc: "Digital health platforms, EHR integrations, and patient portal solutions.",
    href: "/industry/healthcare",
  },
  {
    title: "Food & Restaurant",
    slug: "restaurant",
    image: "/assets/images/industry/restaurant-hero.webp",
    desc: "Online food ordering platforms and custom restaurant management systems.",
    href: "/industry/restaurant",
  },
  {
    title: "Travel",
    slug: "travel",
    image: "/assets/images/industry/travel-hero.webp",
    desc: "Comprehensive travel booking engines and itinerary management systems.",
    href: "/industry/travel",
  },
  {
    title: "Real Estate",
    slug: "realestate",
    image: "/assets/images/industry/realestate-hero.webp",
    desc: "Property listing portals, virtual tours, and real estate CRM platforms.",
    href: "/industry/realestate",
  },
  {
    title: "Supply Chain",
    slug: "supply-chain",
    image: "/assets/images/industry/supply-chain-hero.webp",
    desc: "Real-time logistics tracking, warehouse management, and fleet systems.",
    href: "/industry/supply-chain",
  },
  {
    title: "Social Media Platform",
    slug: "social-media-platform",
    image: "/assets/images/industry/social-media-hero.webp",
    desc: "Interactive community applications, messaging tools, and content networks.",
    href: "/industry/social-media-platform",
  },
  {
    title: "Fintech Applications",
    slug: "fintech-application",
    image: "/assets/images/industry/fintech-hero.webp",
    desc: "Secure digital banking apps, payment gateways, and wallet solutions.",
    href: "/industry/fintech-application",
  },
  {
    title: "E-Commerce Solutions",
    slug: "e-commerce",
    image: "/assets/images/industry/ecommerce-hero.webp",
    desc: "High-converting online storefronts, shopping carts, and inventory portals.",
    href: "/industry/e-commerce",
  },
  {
    title: "Retails",
    slug: "retail",
    image: "/assets/images/industry/retail-hero.webp",
    desc: "Retail POS applications, inventory sync, and omnichannel software.",
    href: "/industry/retail",
  },
  {
    title: "Tutors",
    slug: "tutor",
    image: "/assets/images/industry/tutor-hero.webp",
    desc: "E-learning platforms, virtual classrooms, and online tutoring portals.",
    href: "/industry/tutor",
  },
];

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
  { num: "10+", label: "Industries\nServed" },
  { num: "800+", label: "Successful\nProjects" },
  { num: "15+", label: "Years of\nExperience" },
];

/* ────────────────────────────────────────────────────────────
   Tech Logos
──────────────────────────────────────────────────────────── */

const techLogos = [
  "react",
  "nextjs",
  "nodejs",
  "python",
  "flutter",
  "laravel",
  "shopify",
  "postgresql",
  "mongodb",
  "wordpress",
];

export default function IndustryPage() {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <div className="mt-24">

        <PageHeader
          breadcrumb="Industries"
          title="Industries We Serve"
          description="We deliver domain-specific digital solutions across a wide range of industries — helping businesses innovate, scale, and lead in their markets."
          ctaText="Get Free Consultation →"
          ctaHref="/contact"
        />

        {/* ================= STATS + INDUSTRY CARDS ================= */}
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

            {/* Right Industry Cards */}
            <div className="lg:col-span-3 pt-6 lg:pt-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {industries.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className="group bg-gradient-to-b from-[#212227] to-[#16171a] rounded-3xl p-6 lg:p-7 flex flex-col gap-4 border border-white/10 hover:-translate-y-1 transition-all duration-300 hover:border-[#e52e42]/40 hover:shadow-2xl"
                  >
                    <div className="flex items-center gap-4">
                      <IndustryIconBadge slug={item.slug} size="lg" />
                      <h3 className="text-white font-bold text-lg lg:text-xl leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-gray-300 text-sm lg:text-base leading-relaxed">{item.desc}</p>
                  </Link>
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
                src="/assets/images/hero/hero-about.png"
                alt="Industries We Serve"
                width={600}
                height={500}
                priority
                className="w-full h-auto rounded-3xl object-cover"
              />
            </div>

            {/* Right Content */}
            <div>
              <p className="uppercase tracking-[3px] text-[#b30d29] font-semibold text-sm mb-3">
                What We Do
              </p>

              <h2 className="text-4xl lg:text-5xl font-bold text-[#111827] leading-tight mb-6">
                Domain-Specific
                <span className="text-[#b30d29]"> Digital Solutions </span>
                for Every Industry
              </h2>

              <p className="text-gray-600 text-lg leading-8 mb-5">
                We understand that every industry has unique challenges and
                requirements. Our team crafts tailored digital products that
                address sector-specific pain points and drive real results.
              </p>

              <p className="text-gray-600 text-lg leading-8 mb-8">
                From healthcare platforms and fintech applications to e-commerce
                solutions and food-tech systems, we bring deep domain expertise
                and cutting-edge technology together.
              </p>

              <div className="grid grid-cols-2 gap-5 mb-8">
                <div className="bg-gray-50 rounded-xl p-5">
                  <h3 className="text-3xl font-bold text-[#b30d29]">10+</h3>
                  <p className="text-gray-600 mt-2">Industries Served</p>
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

        {/* ================= ALL INDUSTRIES CARDS ================= */}
        <section className="py-16 lg:py-20 px-6 lg:px-10 text-white">
          <div className="max-w-7xl mx-auto w-full">

            {/* Heading */}
            <div className="text-center mb-14">
              <p className="uppercase tracking-[3px] text-[#b30d29] font-semibold text-sm mb-3">
                Our Expertise
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold">
                Industries We Cover
              </h2>
              <p className="text-gray-300 text-lg mt-5 max-w-3xl mx-auto leading-relaxed">
                Our cross-industry experience enables us to build intelligent,
                scalable, and future-ready digital solutions for businesses of
                all sizes.
              </p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {industries.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="bg-gradient-to-b from-[#212227] to-[#16171a]
                rounded-3xl p-6 flex flex-col h-full border border-white/10
                hover:-translate-y-2 transition-all duration-300
                hover:border-[#e52e42]/40 hover:shadow-2xl group"
                >
                  {/* Domain Showcase Image */}
                  <div className="mb-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0d111a]">
                    <Image
                      src={item.image}
                      alt={`${item.title} Digital Solutions`}
                      width={640}
                      height={400}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Icon + Title */}
                  <div className="flex items-center gap-3.5 mb-3">
                    <IndustryIconBadge slug={item.slug} size="md" />
                    <h3 className="text-lg lg:text-xl font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 text-base leading-relaxed flex-1">
                    {item.desc}
                  </p>

                  {/* Link */}
                  <div className="mt-6 inline-flex items-center text-[#e52e42] font-semibold text-base group-hover:gap-2 transition-all duration-300">
                    Explore Industry
                    <span className="ml-1">→</span>
                  </div>
                </Link>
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
                industry-leading digital products that help businesses grow
                faster and achieve measurable success.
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
          titleColored="& Platforms"
          titleSuffix="We Use"
          subtitle="Scalable frontend, backend, mobile, cloud, and AI technologies powering every industry solution we deliver."
          items={techLogos}
        />
      </div>
    </>
  );
}
