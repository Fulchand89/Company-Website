export const metadata = {
  title: "Magento Development Services for High-Performing Stores",
  description:
    "Grow your online business with Magento development services designed for reliable performance, secure checkout, and a better customer journey.",
  keywords: [
    "magento development services",
    "magento development company india",
    "magento development",
    "magento ecommerce development",
    "magento website development",
    "magento store development",
    "magento custom development",
    "magento extension development",
    "magento migration services",
    "magento maintenance services",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/web/magento",
  },
  openGraph: {
    title: "Magento Development Services for High-Performing Stores | Gupta Tech Web",
    description:
      "Grow your online business with Magento development services designed for reliable performance, secure checkout, and a better customer journey.",
    url: "https://guptatechweb.com/service/web/magento",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Magento Development Services for High-Performing Stores | Gupta Tech Web",
    description:
      "Grow your online business with Magento development services designed for reliable performance, secure checkout, and a better customer journey.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Advanced Product Management",
    desc: "Magento allows efficient handling of large product catalogs, making it easier to manage inventory, categories, and product variations.",
  },
  {
    title: "Secure Payment Integration",
    desc: "Support multiple payment gateways with strong security features that ensure safe and reliable transactions.",
  },
  {
    title: "Flexible Customization",
    desc: "Magento offers extensive customization options, allowing businesses to adapt their ecommerce website based on specific needs.",
  },
  {
    title: "Mobile Responsive Experience",
    desc: "Magento ensures your ecommerce website performs well across all devices, improving accessibility and customer engagement.",
  },
  {
    title: "Improved User Experience",
    desc: "Structured navigation, fast loading pages, and optimized checkout processes help enhance user satisfaction and increase conversions.",
  },
];

const steps = [
  {
    num: "01",
    title: "Catalog & Store Strategy",
    bullets: ["Catalog & SKU architecture", "Multi-store configuration", "Checkout flow planning"],
  },
  {
    num: "02",
    title: "Magento Store & Custom Dev",
    bullets: ["Custom Magento themes", "Extension engineering", "Responsive storefront UI"],
  },
  {
    num: "03",
    title: "Payment, ERP & Migration",
    bullets: ["Secure payment gateways", "Order & inventory sync", "Zero-loss data migration"],
  },
  {
    num: "04",
    title: "Performance Tuning & Launch",
    bullets: ["Varnish & Redis caching", "Security patches & QA", "Production store rollout"],
  },
];

const servicesList = [
  {
    title: "Magento Website Development",
    desc: "We develop fully functional ecommerce websites using Magento, focusing on structured layouts, responsive design, and smooth navigation to improve user experience and support business objectives.",
  },
  {
    title: "Magento Store Development",
    desc: "Our team builds complete ecommerce stores with essential features like product categorization, shopping cart systems, and streamlined checkout processes for efficient online selling.",
  },
  {
    title: "Magento Custom Development",
    desc: "We customize Magento websites to match your business needs, ensuring your ecommerce platform reflects your brand identity and supports specific operational requirements.",
  },
  {
    title: "Magento Extension Development",
    desc: "Enhance your ecommerce website with custom Magento extensions that add advanced functionality and improve overall performance without affecting usability.",
  },
  {
    title: "Magento Migration Services",
    desc: "We help businesses migrate their existing ecommerce website to Magento, ensuring secure data transfer, minimal downtime, and improved system performance.",
  },
  {
    title: "Magento Maintenance Services",
    desc: "Our maintenance services ensure your Magento website stays updated, secure, and optimized for consistent performance and a smooth user experience.",
  },
];

const whyItems = [
  {
    title: "Large-Catalog Performance Mastery",
    desc: "We engineer Magento stores capable of managing complex product variations, multi-warehouse inventory, and high transaction volume.",
  },
  {
    title: "Bespoke Extensions & Integrations",
    desc: "Our Magento specialists build custom modules and seamlessly connect payment gateways, ERPs, and shipping tools.",
  },
  {
    title: "Secure & Conversion-Ready Checkout",
    desc: "We optimize page load times, navigation structures, and streamlined checkout flows to increase conversion rates.",
  },
];

const faqs = [
  {
    q: "Why Choose Gupta Tech Web for Magento Development Services?",
    a: "Gupta Tech Web delivers reliable Magento development services focused on performance, usability, and business requirements. We ensure every ecommerce website is designed to support smooth operations and long-term growth.",
  },
  {
    q: "What are Magento development services?",
    a: "Magento development services include building, customizing, and maintaining ecommerce websites using the Magento platform to support online business operations.",
  },
  {
    q: "Is Magento suitable for ecommerce websites?",
    a: "Yes, Magento is ideal for ecommerce websites that require advanced features, customization options, and the ability to manage large product inventories.",
  },
  {
    q: "How long does it take to develop a Magento website?",
    a: "The timeline depends on project complexity, features, and customization requirements. A standard ecommerce website may take a few weeks to complete.",
  },
  {
    q: "Can I migrate my existing website to Magento?",
    a: "Yes, existing ecommerce websites can be migrated to Magento with proper data transfer, ensuring improved performance and functionality.",
  },
];

export default function MagentoDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Magento "
      heroTitleColored="Development Services"
      heroTitleSuffix="for Ecommerce"
      heroDesc1="Build a powerful ecommerce website with Magento development services designed for performance and flexibility."
      heroDesc2="Gupta Tech Web delivers secure, feature-rich online stores that support smooth product management, reliable payment integration, and engaging user experience for modern businesses."
      heroImage="/assets/images/service/web/ecommerce-scalable-dark.jpg"
      aboutTitlePrefix="Magento Development for "
      aboutTitleColored="High-Performance Ecommerce"
      aboutTitleSuffix="Websites"
      aboutDesc1="Magento is a robust ecommerce platform known for its advanced features and flexibility in building dynamic online stores. It allows businesses to manage large product catalogs, handle complex transactions, and deliver a structured shopping experience with secure payment integration, efficient order management, and responsive design."
      aboutDesc2="Its extensive customization options make it suitable for businesses with unique requirements, while built-in tools help improve user experience and operational control for long-term online growth."
      aboutImage1="/assets/images/service/web/ecommerce-about-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Advantages of Magento for Ecommerce Businesses"
      features={features}
      steps={steps}
      servicesTitlePrefix="Our "
      servicesTitleColored="Magento Development"
      servicesTitleSuffix="Services"
      servicesDesc="Gupta Tech Web offers complete Magento development services to help businesses build, manage, and enhance high-performing ecommerce websites."
      servicesList={servicesList}
      scalableTitleLine1="Enterprise-Grade"
      scalableTitleLine2="Magento Stores &"
      scalableTitleLine3="Custom Extensions"
      scalableImage="/assets/images/service/web/web-scalable-dark.jpg"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Magento"
      whyChooseDesc="We combine deep Magento architecture knowledge with conversion-focused UX to deliver resilient, scalable ecommerce stores."
      whyItems={whyItems}
      whyRightTitle="Enterprise Magento Excellence"
      whyRightDesc1="Our Magento builds give merchants complete operational control over large product catalogs, pricing rules, and multi-store workflows."
      whyRightDesc2="We manage security updates, caching optimization, and seamless third-party integrations for consistent storefront performance."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our Magento"
      techStackTitleSuffix="Stack"
      techLogos={[
        "magento",
        "php",
        "mysql",
        "redis",
        "stripe",
        "html5",
        "css3",
        "javascript",
        "react",
        "graphql",
        "docker",
        "cloudflare",
      ]}
      faqSubtitle="Magento Development FAQs"
      faqDesc="Find answers to common questions about Magento development services and ecommerce website solutions."
      faqs={faqs}
      bannerTitle="Start Your Magento Ecommerce Project with Experts"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
