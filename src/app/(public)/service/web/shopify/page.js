export const metadata = {
  title: "Shopify Development Services",
  description: "Custom Shopify theme engineering, Shopify Plus enterprise setups, private app development, and headless commerce with Hydrogen.",
  alternates: {
    canonical: "https://guptatechweb.com/service/web/shopify",
  },
  openGraph: {
    title: "Shopify Development Services | Gupta Tech Web",
    description: "Custom Shopify theme engineering, Shopify Plus enterprise setups, private app development, and headless commerce with Hydrogen.",
    url: "https://guptatechweb.com/service/web/shopify",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Development Services | Gupta Tech Web",
    description: "Custom Shopify theme engineering, Shopify Plus enterprise setups, private app development, and headless commerce with Hydrogen.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Custom Liquid theme development tailored for high mobile conversion rates.",
  "Shopify Plus Checkout Extensibility and custom private app development.",
  "Headless commerce architecture utilizing Shopify Hydrogen and Oxygen.",
  "Bi-directional ERP, CRM, and inventory synchronization via Shopify GraphQL API.",
];

const steps = [
  {
    num: "01",
    title: "Store Strategy & UX Wireframing",
    bullets: ["E-commerce UX mapping", "Catalog structure planning", "Checkout funnel setup"],
  },
  {
    num: "02",
    title: "Custom Theme & Liquid Coding",
    bullets: ["Bespoke Liquid templates", "Section-based schema UI", "Mobile-first layout design"],
  },
  {
    num: "03",
    title: "App & Payment Integration",
    bullets: ["Private app development", "ERP & inventory webhooks", "Gateway configuration"],
  },
  {
    num: "04",
    title: "Speed Audit & Store Launch",
    bullets: ["App script optimization", "Cross-browser QA testing", "DNS & domain cutover"],
  },
];

const servicesList = [
  "Custom Shopify Theme Development",
  "Shopify Plus Enterprise Setup",
  "Custom Private Shopify App Development",
  "Headless Shopify Storefronts (Hydrogen)",
  "Platform Migration to Shopify",
  "Payment & Shipping Gateway Integrations",
  "Shopify Speed & Conversion Tuning",
  "Ongoing Store Growth & SLA Support",
];

const whyItems = [
  {
    title: "Certified Shopify Partners",
    desc: "Our engineering team has extensive experience delivering custom Liquid themes, Remix apps, and enterprise Shopify Plus solutions.",
  },
  {
    title: "Conversion-Focused Engineering",
    desc: "We build intuitive shopping carts, sticky checkout bars, rapid filtering, and friction-free purchase paths.",
  },
  {
    title: "Seamless Third-Party Connectivity",
    desc: "We integrate Shopify smoothly with SAP, NetSuite, Salesforce, Klaviyo, and custom logistics providers.",
  },
];

const faqs = [
  {
    q: "Why should I choose custom Shopify theme development instead of a pre-built template?",
    a: "Custom Shopify themes eliminate unnecessary code bloat, increase mobile page loading speed, reflect your brand's unique visual identity, and optimize user conversion funnels.",
  },
  {
    q: "What are the benefits of upgrading to Shopify Plus?",
    a: "Shopify Plus provides advanced checkout customization via Checkout Extensibility, higher API rate limits, custom workflow automation (Shopify Flow), and dedicated multi-currency enterprise capabilities.",
  },
  {
    q: "What is Headless Shopify with Hydrogen?",
    a: "Headless Shopify separates the frontend display layer from backend commerce data using Shopify's Hydrogen framework (React) and Oxygen hosting, delivering lightning-fast speed and total design freedom.",
  },
  {
    q: "Can you migrate my existing online store to Shopify without losing SEO or data?",
    a: "Yes, we migrate product catalogues, customer accounts, order history, and blog posts to Shopify while setting up 301 redirects to preserve your organic search engine traffic.",
  },
  {
    q: "Can you develop custom private apps for our Shopify store?",
    a: "Yes, we build private Node.js or Remix Shopify apps that connect your store to custom ERPs, fulfillment centers, or internal inventory management tools.",
  },
  {
    q: "How do you optimize Shopify store conversion rates?",
    a: "We streamline product filtering, implement instant search, optimize single-page checkout flows, add trust badges, and ensure instant mobile page rendering.",
  },
];

export default function ShopifyDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="High-Converting "
      heroTitleColored="Shopify Development"
      heroTitleSuffix=" Services"
      heroDesc1="Build high-converting, scalable e-commerce stores with our custom Shopify and Shopify Plus development services. We engineer custom Liquid themes, private Shopify apps, seamless checkout customizations, and headless storefronts with Hydrogen and React."
      heroDesc2="Our Shopify experts focus on mobile performance, seamless payment processing, and enterprise inventory integrations to maximize your revenue growth."
      heroImage="/assets/images/service/web/shopify-hero.png"
      aboutTitlePrefix="Maximize E-Commerce Growth With "
      aboutTitleColored="Shopify &amp; Shopify Plus"
      aboutTitleSuffix=""
      aboutDesc1="Shopify provides an unmatched e-commerce ecosystem. We craft tailored online stores that leverage Shopify's secure cloud infrastructure while providing a bespoke shopping experience for your brand."
      aboutDesc2="From fast page rendering to custom subscription models and B2B pricing portals, our engineering team builds store experiences that turn visitors into loyal customers."
      aboutImage1="/assets/images/service/web/shopify-about1.png"
      aboutImage2="/assets/images/service/web/shopify-about2.png"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services Provided by Our "
      servicesTitleColored="Shopify Specialists"
      servicesTitleSuffix=""
      servicesDesc="Explore our comprehensive array of custom Shopify solutions designed for scaling D2C and B2B brands."
      servicesList={servicesList}
      scalableTitleLine1="Scalable & High-Converting"
      scalableTitleLine2="Shopify & Shopify Plus"
      scalableTitleLine3="E-Commerce Platforms"
      scalableImage="/assets/images/service/web/shopify-scalable.png"
      whyChooseTitlePrefix="Why Partner With "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix=" for Shopify"
      whyChooseDesc="We blend commercial e-commerce strategy with deep technical mastery of Liquid, GraphQL, and Headless commerce."
      whyItems={whyItems}
      whyRightTitle="Bespoke Shopify Storefronts"
      whyRightDesc1="Our custom Shopify stores provide effortless content administration alongside high-speed purchasing workflows."
      whyRightDesc2="We strictly follow Shopify development best practices to ensure seamless theme updates and app compatibility."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our Shopify"
      techStackTitleSuffix=" Stack"
      techLogos={[
        "shopify",
        "react",
        "nextjs",
        "typescript",
        "javascript",
        "html5",
        "css3",
        "tailwind",
        "nodejs",
        "graphql",
        "ga4",
        "cloudflare",
      ]}
      faqDesc="Get answers to technical and strategic questions about custom Shopify and Shopify Plus development."
      faqs={faqs}
      bannerTitle="Scale Your E-Commerce Revenue With a Custom Shopify Store"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
