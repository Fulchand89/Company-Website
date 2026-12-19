export const metadata = {
  title: "Best Shopify Development Company",
  description:
    "Get expert Shopify web development services in India. Gupta Tech Web builds scalable, secure, and engaging online stores for your business.",
  keywords: [
    "shopify development company",
    "shopify development services",
    "shopify website development",
    "shopify developers",
    "shopify development company in india",
    "shopify store development",
    "shopify ecommerce development",
    "shopify app development",
    "shopify migration services",
    "shopify plus development",
    "custom shopify theme development",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/web/shopify",
  },
  openGraph: {
    title: "Best Shopify Development Company | Gupta Tech Web",
    description:
      "Get expert Shopify web development services in India. Gupta Tech Web builds scalable, secure, and engaging online stores for your business.",
    url: "https://guptatechweb.com/service/web/shopify",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Shopify Development Company | Gupta Tech Web",
    description:
      "Get expert Shopify web development services in India. Gupta Tech Web builds scalable, secure, and engaging online stores for your business.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Easy to Manage Platform",
    desc: "Shopify allows you to manage products, orders, and customers without technical complexity.",
  },
  {
    title: "Built-In Marketing & SEO",
    desc: "With features like shopify seo optimization, email marketing, and analytics, you can improve visibility and reach more customers.",
  },
  {
    title: "Secure and Stable System",
    desc: "Shopify ensures secure transactions, reliable hosting, and consistent uptime for your store.",
  },
  {
    title: "Multi-Channel Selling",
    desc: "Sell products across your website, social media platforms, and physical stores from one dashboard.",
  },
  {
    title: "Supports Business Growth",
    desc: "As your business expands, Shopify allows you to add features, products, and integrations without difficulty.",
  },
];

const steps = [
  {
    num: "01",
    title: "Store Strategy & UX Planning",
    bullets: ["E-commerce UX mapping", "Catalog structure planning", "Checkout funnel setup"],
  },
  {
    num: "02",
    title: "Custom Theme & Liquid Dev",
    bullets: ["Custom Liquid templates", "Section-based storefront UI", "Responsive mobile design"],
  },
  {
    num: "03",
    title: "App & API Integrations",
    bullets: ["Custom Shopify apps", "Payment & ERP connectors", "Third-party API sync"],
  },
  {
    num: "04",
    title: "Speed Audit & Store Launch",
    bullets: ["Performance optimization", "SEO & redirect migration", "Domain & live cutover"],
  },
];

const servicesList = [
  {
    title: "Shopify Store Development",
    desc: "We build complete online stores with a clean structure, fast loading speed, and smooth navigation. Our shopify store development focuses on creating user-friendly experiences that help convert visitors into customers across all devices.",
  },
  {
    title: "Custom Shopify Theme Development",
    desc: "We design visually appealing Shopify stores that reflect your brand identity. Our custom shopify theme development ensures consistency, better engagement, and a seamless experience for your customers.",
  },
  {
    title: "Shopify App Development",
    desc: "We develop custom applications to extend your store's functionality. Our shopify app development services help automate processes, improve efficiency, and enhance overall store performance.",
  },
  {
    title: "Shopify Migration Services",
    desc: "We help you move your existing store to Shopify without data loss or disruption. Our shopify migration services ensure a smooth transition while maintaining your store's performance and structure.",
  },
  {
    title: "Shopify API & App Integration",
    desc: "We integrate your Shopify store with third-party tools and systems using shopify api integration. This helps streamline operations, improve workflows, and connect your business tools efficiently.",
  },
  {
    title: "Shopify Plus Development",
    desc: "For businesses handling larger operations, our shopify plus development services provide advanced features, better control, and improved performance to support higher traffic and sales.",
  },
];

const whyItems = [
  {
    title: "Custom Themes & Brand Consistency",
    desc: "We craft bespoke Liquid themes that elevate your brand identity, eliminate unnecessary bloat, and accelerate mobile conversions.",
  },
  {
    title: "Conversion & Speed Optimization",
    desc: "We optimize storefront performance, product discovery, and frictionless checkout flows so more visitors turn into paying customers.",
  },
  {
    title: "Seamless ERP & App Connectivity",
    desc: "We build custom Shopify apps and API integrations connecting payments, inventory, fulfillment, and CRM tools smoothly.",
  },
];

const faqs = [
  {
    q: "What makes Gupta Tech Web the best Shopify development company?",
    a: "Gupta Tech Web is known as a best shopify development company because of its focus on quality, performance, and customer satisfaction.",
  },
  {
    q: "What is included in Shopify development services?",
    a: "Our shopify ecommerce development includes store setup, design, app development, integrations, and ongoing support.",
  },
  {
    q: "Do you offer Shopify development services in India?",
    a: "Yes, we provide shopify development services in india for startups, small businesses, and enterprises.",
  },
  {
    q: "Can you improve my existing Shopify store?",
    a: "Yes, we offer optimization, redesign, and shopify performance optimization to improve speed and user experience.",
  },
  {
    q: "Do you provide long-term support?",
    a: "Yes, our shopify maintenance & support services ensure your store stays updated, secure, and fully functional.",
  },
];

export default function ShopifyDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Shopify "
      heroTitleColored="Development Company"
      heroTitleSuffix=""
      heroDesc1="Launch and grow your online store with professional shopify development services from Gupta Tech Web. We build fast, user-friendly Shopify websites that help businesses attract visitors and turn them into customers."
      heroDesc2="From store setup to advanced integrations, everything is built to improve performance and sales."
      heroImage="/assets/images/service/web/ecommerce-scalable-dark.jpg"
      aboutTitlePrefix="What is Shopify and "
      aboutTitleColored="Why It Matters"
      aboutTitleSuffix="for Your Business"
      aboutDesc1="Shopify is a complete eCommerce platform designed to help businesses create, manage, and grow online stores with ease. With shopify website development, you can build a fully functional, mobile-responsive store without complex coding while still having full control over design and features."
      aboutDesc2="It supports multiple business models including online retail, POS systems, subscription services, digital products, and dropshipping. With built-in tools like shopify seo optimization, secure payment gateways, and analytics, businesses can manage operations and marketing from one platform."
      aboutImage1="/assets/images/service/web/ecommerce-about-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Benefits of Using Shopify for Your Business"
      features={features}
      steps={steps}
      servicesTitlePrefix="Our "
      servicesTitleColored="Shopify Development"
      servicesTitleSuffix="Services"
      servicesDesc="Every successful online store starts with the right foundation. As a best shopify development company in India, our Shopify development services are focused on creating powerful, user-friendly stores that drive engagement and increase sales."
      servicesList={servicesList}
      scalableTitleLine1="Scalable & High-Converting"
      scalableTitleLine2="Shopify & Shopify Plus"
      scalableTitleLine3="E-Commerce Storefronts"
      scalableImage="/assets/images/service/web/web-scalable-dark.jpg"
      whyChooseTitlePrefix="Why Partner With "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Shopify"
      whyChooseDesc="We blend commercial e-commerce strategy with deep technical mastery of Shopify Liquid, API integrations, and Shopify Plus."
      whyItems={whyItems}
      whyRightTitle="Bespoke Shopify Storefronts"
      whyRightDesc1="Our custom Shopify stores provide effortless catalog administration alongside high-speed purchasing workflows."
      whyRightDesc2="We follow Shopify best practices to ensure smooth theme updates, app reliability, and continuous store growth."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our Shopify"
      techStackTitleSuffix="Stack"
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
      faqSubtitle="Frequently Asked Questions"
      faqDesc="Here are answers to common questions about Shopify services and how Gupta Tech Web can support your business."
      faqs={faqs}
      bannerTitle="Every click matters—build a Shopify store that turns visitors into paying customers."
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
