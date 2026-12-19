export const metadata = {
  title: "BigCommerce Development Services in India",
  description:
    "Build high-performing online stores with expert BigCommerce development services from Gupta Tech Web. Get custom design, migration, B2B setup, and SEO-friendly ecommerce solutions for faster growth.",
  keywords: [
    "bigcommerce development services",
    "bigcommerce developers india",
    "bigcommerce store setup",
    "bigcommerce migration services",
    "headless commerce bigcommerce",
    "b2b bigcommerce solutions",
    "ecommerce development india",
    "bigcommerce seo optimization",
    "custom bigcommerce store design",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/web/bigcommerce",
  },
  openGraph: {
    title: "BigCommerce Development Services in India | Gupta Tech Web",
    description:
      "Build high-performing online stores with expert BigCommerce development services from Gupta Tech Web. Get custom design, migration, B2B setup, and SEO-friendly ecommerce solutions for faster growth.",
    url: "https://guptatechweb.com/service/web/bigcommerce",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BigCommerce Development Services in India | Gupta Tech Web",
    description:
      "Build high-performing online stores with expert BigCommerce development services from Gupta Tech Web. Get custom design, migration, B2B setup, and SEO-friendly ecommerce solutions for faster growth.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Fast & Optimized Stores",
    desc: "Native performance tools and CDN support ensure pages load quickly, reducing bounce rates.",
  },
  {
    title: "Secure Platform",
    desc: "Level 1 PCI-compliance protects sensitive customer data and builds trust.",
  },
  {
    title: "Advanced B2B Features",
    desc: "Built-in wholesale functions simplify bulk transactions and pricing.",
  },
  {
    title: "Multi-Channel Selling",
    desc: "Manage Amazon, eBay, and social platforms from a single dashboard.",
  },
  {
    title: "SEO-Friendly Architecture",
    desc: "Customizable URLs, microdata support, and fast-loading pages enhance organic visibility.",
  },
];

const steps = [
  {
    num: "01",
    title: "Store & B2B Architecture",
    bullets: ["Catalog & multi-storefront plan", "B2B wholesale pricing rules", "SEO URL & redirect audit"],
  },
  {
    num: "02",
    title: "Custom Storefront Design",
    bullets: ["Stencil theme customization", "Headless React / Next.js UI", "Responsive mobile UX"],
  },
  {
    num: "03",
    title: "API, ERP & Payment Sync",
    bullets: ["Razorpay / PayU / Stripe setup", "ERP & CRM bi-directional APIs", "Multi-channel feed setup"],
  },
  {
    num: "04",
    title: "QA Testing & Store Launch",
    bullets: ["Checkout & tax verification", "Core Web Vitals tuning", "Zero-downtime migration"],
  },
];

const servicesList = [
  {
    title: "Custom Storefront Design",
    desc: "Create visually striking, responsive storefronts that reflect your brand identity while delivering optimal performance on all devices.",
  },
  {
    title: "BigCommerce Migration Services",
    desc: "Move from Shopify, Magento, or legacy systems without data loss, maintaining SEO rankings and ensuring a smooth transition.",
  },
  {
    title: "Headless Commerce Solutions",
    desc: "Decouple frontend from backend to deliver fast, app-like experiences and flexible design options for a modern shopping experience.",
  },
  {
    title: "B2B Store Configuration",
    desc: "Set up wholesale pricing, restricted catalogs, and automated quote management to streamline corporate sales processes.",
  },
  {
    title: "Product Catalog Management",
    desc: "Organize complex inventories efficiently, keeping products searchable, optimized for Google Shopping, and easy to manage.",
  },
  {
    title: "Third-Party API & ERP Integration",
    desc: "Sync your BigCommerce store with essential tools, including Indian payment gateways and global ERP/CRM systems for unified operations.",
  },
];

const whyItems = [
  {
    title: "Open SaaS & Headless Mastery",
    desc: "We leverage BigCommerce's API-first framework to build headless React/Next.js storefronts and multi-storefront experiences.",
  },
  {
    title: "B2B & Indian Payment Ready",
    desc: "From GST-compliant B2B workflows and wholesale pricing to Razorpay, PayU, and BillDesk checkout, we configure every detail.",
  },
  {
    title: "Zero-Loss Migrations & SEO Rigor",
    desc: "Our migration process protects existing search rankings, customer accounts, and product data during platform transitions.",
  },
];

const faqs = [
  {
    q: "Why Choose Gupta Tech Web for BigCommerce Development Services?",
    a: "Partnering with Gupta Tech Web ensures your store is not only built but optimized for performance, security, and user engagement. Our team in India focuses on UX, SEO, and technical rigor to create ecommerce platforms that drive measurable results.",
  },
  {
    q: "How long does a BigCommerce migration take?",
    a: "Typically 4–8 weeks depending on store size, product data, and design requirements, including full SEO audit.",
  },
  {
    q: "Is BigCommerce suitable for B2B businesses in India?",
    a: "Yes. With B2B Edition, you can manage bulk discounts, GST-compliant invoicing, and customer-specific pricing.",
  },
  {
    q: "Can I implement headless commerce with my existing CMS?",
    a: "Absolutely. BigCommerce integrates seamlessly with WordPress, Contentful, or React/Next.js frontends for a flexible store setup.",
  },
  {
    q: "Does BigCommerce support local Indian payment gateways?",
    a: "Yes. BigCommerce supports Razorpay, PayU, BillDesk, and other major Indian payment solutions for smooth checkout experiences.",
  },
];

export default function BigCommerceDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="BigCommerce "
      heroTitleColored="Development Services"
      heroTitleSuffix="for High-Performing Online Stores"
      heroDesc1="At Gupta Tech Web, we provide expert BigCommerce development services to build online stores that perform flawlessly."
      heroDesc2="From store setup and product catalog management to performance optimization, we deliver secure, efficient, and search-friendly ecommerce solutions for businesses across India."
      heroImage="/assets/images/service/uiux-responsive-devices.png"
      aboutTitlePrefix="Why BigCommerce is "
      aboutTitleColored="Ideal for Your Online Store"
      aboutTitleSuffix=""
      aboutDesc1="BigCommerce combines the simplicity of SaaS with the flexibility of open commerce platforms, making it a top choice for businesses seeking reliable, high-performance ecommerce. Its API-first framework allows for headless integrations, multi-storefront management, and custom storefront architectures capable of handling high traffic volumes."
      aboutDesc2="With built-in B2B functionality, advanced product catalog management, responsive design capabilities, and SEO-friendly infrastructure, BigCommerce helps online stores achieve higher search visibility and improved conversion rates."
      aboutImage1="/assets/images/service/web/ecommerce-about-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Benefits of BigCommerce Development Services"
      features={features}
      steps={steps}
      servicesTitlePrefix="Our "
      servicesTitleColored="BigCommerce"
      servicesTitleSuffix="Services"
      servicesDesc="Gupta Tech Web provides a full range of BigCommerce development services to optimize every aspect of your online store for performance and growth."
      servicesList={servicesList}
      scalableTitleLine1="API-First & Scalable"
      scalableTitleLine2="BigCommerce B2B"
      scalableTitleLine3="& Headless Storefronts"
      scalableImage="/assets/images/service/web/ecommerce-scalable-dark.jpg"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for BigCommerce"
      whyChooseDesc="We combine UX design, technical SEO, and API engineering to build BigCommerce platforms that accelerate retail and B2B growth."
      whyItems={whyItems}
      whyRightTitle="Open SaaS Commerce Scale"
      whyRightDesc1="Our BigCommerce builds pair Level 1 PCI-compliant cloud stability with bespoke storefront styling and headless speed."
      whyRightDesc2="We integrate multi-channel marketplaces, regional payment gateways, and enterprise ERPs cleanly into one unified hub."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our BigCommerce"
      techStackTitleSuffix="Stack"
      techLogos={[
        "bigcommerce",
        "react",
        "nextjs",
        "typescript",
        "graphql",
        "rest-api",
        "stripe",
        "wordpress",
        "tailwind",
        "ga4",
        "search-console",
        "cloudflare",
      ]}
      faqSubtitle="BigCommerce Development FAQs"
      faqDesc="Have questions about BigCommerce development services? Below, we answer some of the most common queries about migration, B2B features, headless commerce, and local payment integrations."
      faqs={faqs}
      bannerTitle="Build Your BigCommerce Store With Experts"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
