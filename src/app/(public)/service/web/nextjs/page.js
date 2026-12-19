export const metadata = {
  title: "Reliable Next.js Development Services",
  description:
    "Deliver fast, SEO-friendly, and dynamic Next.js web applications with Gupta Tech Web. Expert solutions for businesses seeking responsive, high-performance websites.",
  keywords: [
    "next.js development services",
    "next.js server-side rendering",
    "next.js web application development",
    "next.js seo benefits",
    "next.js framework india",
    "next.js ssr website solutions",
    "seo optimized next.js applications",
    "next.js react ssr development india",
    "next.js full-stack development india",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/web/nextjs",
  },
  openGraph: {
    title: "Reliable Next.js Development Services | Gupta Tech Web",
    description:
      "Deliver fast, SEO-friendly, and dynamic Next.js web applications with Gupta Tech Web. Expert solutions for businesses seeking responsive, high-performance websites.",
    url: "https://guptatechweb.com/service/web/nextjs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reliable Next.js Development Services | Gupta Tech Web",
    description:
      "Deliver fast, SEO-friendly, and dynamic Next.js web applications with Gupta Tech Web. Expert solutions for businesses seeking responsive, high-performance websites.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Enhanced SEO Performance",
    desc: "Server-side rendering allows search engines to crawl and index pages efficiently. This improves organic traffic, increases visibility, and helps your website rank higher in search results.",
  },
  {
    title: "Faster Load Times",
    desc: "Pre-rendered pages and optimized code reduce delays, providing smooth and responsive navigation. Quick loading pages improve user retention and reduce bounce rates.",
  },
  {
    title: "Responsive & Interactive",
    desc: "Next.js enables dynamic interfaces that adapt seamlessly to all devices. Users enjoy interactive, engaging experiences, whether on desktop, tablet, or mobile.",
  },
  {
    title: "Easy Maintenance & Scalability",
    desc: "Modular architecture allows easy updates, feature integration, and troubleshooting. This reduces long-term maintenance costs and ensures future-ready web applications.",
  },
  {
    title: "Reliable Performance under Traffic",
    desc: "Server-side rendering ensures your applications remain stable and fast even during high traffic periods, supporting enterprise-level demands and growth.",
  },
];

const steps = [
  {
    num: "01",
    title: "SSR & SEO Strategy",
    bullets: ["App Router route planning", "SSR vs SSG rendering mix", "Metadata & schema setup"],
  },
  {
    num: "02",
    title: "Next.js Full-Stack Engineering",
    bullets: ["React Server Components", "Modular reusable UI", "Route handlers & API layer"],
  },
  {
    num: "03",
    title: "API, Auth & Cache Integration",
    bullets: ["Database & CMS sync", "Edge caching & ISR setup", "Security & rate limiting"],
  },
  {
    num: "04",
    title: "Core Web Vitals & Launch",
    bullets: ["Lighthouse speed tuning", "Image & font optimization", "Zero-downtime deployment"],
  },
];

const servicesList = [
  {
    title: "Server-Side Rendering (SSR) Solutions",
    desc: "Build SEO-friendly applications with Next.js SSR, ensuring faster page loads, improved user experience, and better search engine indexing.",
  },
  {
    title: "Static Site Generation (SSG)",
    desc: "Generate pre-rendered pages that load instantly, enhance performance, and offer consistent experience across all devices.",
  },
  {
    title: "Custom Next.js Web Apps",
    desc: "Develop interactive and dynamic web applications tailored to your business needs, improving engagement and conversion rates.",
  },
  {
    title: "Next.js SEO Optimization",
    desc: "Implement on-page SEO, structured data, meta tags, and server-side rendering strategies to maximize online visibility.",
  },
  {
    title: "API Integration & Backend Support",
    desc: "Seamlessly integrate APIs, databases, and third-party services for full-featured web applications with reliable functionality.",
  },
  {
    title: "Performance & Security Enhancements",
    desc: "Optimize speed, implement caching strategies, and secure sensitive data to ensure robust and smooth operations.",
  },
];

const whyItems = [
  {
    title: "React SSR & App Router Experts",
    desc: "We architect hybrid SSR, SSG, and ISR rendering strategies tailored to maximize organic visibility and speed.",
  },
  {
    title: "SEO-First Engineering",
    desc: "Clean semantic markup, structured JSON-LD schema, dynamic OpenGraph tags, and fast TTFB keep search engines indexing effortlessly.",
  },
  {
    title: "Built for High Traffic Resilience",
    desc: "Edge caching, optimized asset delivery, and modular React components ensure reliable performance under traffic spikes.",
  },
];

const faqs = [
  {
    q: "Why Choose Gupta Tech Web for Next.js Development?",
    a: "Gupta Tech Web combines deep technical expertise with business insights to deliver high-performance Next.js applications. Our solutions are fast, responsive, SEO-friendly, and designed to help Indian businesses enhance visibility, engagement, and conversions online.",
  },
  {
    q: "How does Next.js improve website SEO and performance?",
    a: "Next.js uses server-side rendering (SSR) and static site generation (SSG) to pre-render pages, making content easily discoverable by search engines. This improves indexing, boosts page load speed, and enhances overall website performance for better user experience.",
  },
  {
    q: "Can APIs be integrated with Next.js applications?",
    a: "Yes, Next.js supports seamless API integration. Our team can connect your applications to internal or third-party APIs, databases, and services, ensuring dynamic content delivery and robust functionality for modern web applications.",
  },
  {
    q: "What is the difference between SSR and SSG in Next.js?",
    a: "SSR (Server-Side Rendering) generates pages on the server per request, ensuring dynamic content is always fresh. SSG (Static Site Generation) pre-renders pages at build time for faster load times and better performance, ideal for content-heavy websites.",
  },
  {
    q: "How long does a typical Next.js project take to complete?",
    a: "Project timelines vary based on complexity, features, and integrations. Typically, a small to medium Next.js web application takes 4–8 weeks, while larger enterprise-level projects may take longer, ensuring quality, testing, and optimization.",
  },
];

export default function NextjsDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Next.js "
      heroTitleColored="Development Services"
      heroTitleSuffix="in India"
      heroDesc1="Gupta Tech Web delivers high-performance Next.js applications with server-side rendering for faster load times and better SEO."
      heroDesc2="We create dynamic, responsive web solutions that enhance user engagement, improve visibility, and help businesses across India achieve measurable growth."
      heroImage="/assets/images/service/web/nextjs-hero.webp"
      aboutTitlePrefix="About "
      aboutTitleColored="Next.js Development"
      aboutTitleSuffix=""
      aboutDesc1="Next.js is a modern React framework that combines server-side rendering (SSR) and static site generation (SSG) to deliver high-performing web applications. It allows developers to build dynamic, SEO-friendly websites with faster load times and improved user experience."
      aboutDesc2="Next.js supports modular, reusable components, optimized routing, and API integration. By leveraging Next.js, Gupta Tech Web ensures your website performs reliably under heavy traffic while achieving stronger search engine rankings across India."
      aboutImage1="/assets/images/service/web/web-about-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Benefits of Next.js Development"
      features={features}
      steps={steps}
      servicesTitlePrefix="Next.js "
      servicesTitleColored="Services"
      servicesTitleSuffix="We Provide"
      servicesDesc="Gupta Tech Web offers comprehensive Next.js services to build responsive, fast, and SEO-friendly web applications for businesses in India."
      servicesList={servicesList}
      scalableTitleLine1="SEO-Ready & Fast"
      scalableTitleLine2="Next.js SSR Websites"
      scalableTitleLine3="& Full-Stack Web Apps"
      scalableImage="/assets/images/service/web/web-scalable-dark.jpg"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Next.js"
      whyChooseDesc="We combine deep React SSR mastery with technical SEO precision to build web platforms engineered for organic growth and speed."
      whyItems={whyItems}
      whyRightTitle="Full-Stack Next.js Performance"
      whyRightDesc1="We pair Next.js server rendering with clean TypeScript architecture, optimizing images, fonts, and bundles automatically."
      whyRightDesc2="From marketing portals to multi-tenant SaaS products, our builds achieve rapid load times and dependable search visibility."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our Next.js"
      techStackTitleSuffix="Stack"
      techLogos={[
        "nextjs",
        "react",
        "typescript",
        "javascript",
        "tailwind",
        "nodejs",
        "postgresql",
        "mongodb",
        "graphql",
        "docker",
        "search-console",
        "cloudflare",
      ]}
      faqSubtitle="Next.js Development FAQs"
      faqDesc="Explore common questions about Next.js development and why Gupta Tech Web is the preferred choice for businesses. Our team ensures fast, responsive, and SEO-optimized web applications that deliver measurable results."
      faqs={faqs}
      bannerTitle="Build Your Next.js Website Today"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
