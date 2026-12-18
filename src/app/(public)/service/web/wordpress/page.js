export const metadata = {
  title: "WordPress Development Services",
  description: "Bespoke WordPress theme and plugin development, WooCommerce store engineering, and headless WordPress setups for maximum speed and security.",
  alternates: {
    canonical: "https://guptatechweb.com/service/web/wordpress",
  },
  openGraph: {
    title: "WordPress Development Services | Gupta Tech Web",
    description: "Bespoke WordPress theme and plugin development, WooCommerce store engineering, and headless WordPress setups for maximum speed and security.",
    url: "https://guptatechweb.com/service/web/wordpress",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WordPress Development Services | Gupta Tech Web",
    description: "Bespoke WordPress theme and plugin development, WooCommerce store engineering, and headless WordPress setups for maximum speed and security.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Custom PHP & Gutenberg block development eliminating reliance on bulky plugins.",
  "Zero-bloat custom theme architecture engineered for top Core Web Vitals scores.",
  "WooCommerce store development with custom checkout flows and ERP sync.",
  "Headless WordPress setups leveraging REST API and GraphQL with React or Next.js.",
];

const steps = [
  {
    num: "01",
    title: "Strategy & Wireframing",
    bullets: ["Content architecture mapping", "Custom UX wireframing", "Security policy definition"],
  },
  {
    num: "02",
    title: "Custom Theme & Block Development",
    bullets: ["Pixel-perfect PHP coding", "Custom Gutenberg blocks", "ACF Pro field setup"],
  },
  {
    num: "03",
    title: "WooCommerce & API Integration",
    bullets: ["Payment gateway setup", "Inventory ERP sync", "REST/GraphQL API hooks"],
  },
  {
    num: "04",
    title: "Speed Tuning & Go-Live",
    bullets: ["Redis object caching", "Core Web Vitals audit", "DNS & server migration"],
  },
];

const servicesList = [
  "Custom WordPress Theme Development",
  "Gutenberg Block Engineering",
  "Headless WordPress & GraphQL",
  "WooCommerce Store Customization",
  "WordPress Speed & Core Web Vitals Tuning",
  "Platform Migration to WordPress",
  "Security Hardening & Malware Shielding",
  "Ongoing WordPress Maintenance",
];

const whyItems = [
  {
    title: "Custom Code, No Page Builders",
    desc: "We write clean, semantic PHP and modern JS templates without using slow, vulnerable page builder plugins.",
  },
  {
    title: "Core Web Vitals Excellence",
    desc: "Our WordPress builds achieve 90+ Google PageSpeed scores through clean code asset delivery and server caching.",
  },
  {
    title: "Enterprise Hardened Security",
    desc: "We enforce strict firewall rules, multi-factor auth, database prefix obfuscation, and zero-day security updates.",
  },
];

const faqs = [
  {
    q: "Why choose custom WordPress development over off-the-shelf themes?",
    a: "Custom WordPress development ensures clean, lightweight code built specifically for your brand, eliminating unnecessary plugin bloat and providing superior speed, security, and SEO performance.",
  },
  {
    q: "How do you optimize WordPress sites for Core Web Vitals?",
    a: "We write custom PHP templates, defer non-critical scripts, optimize database queries, implement server-side caching (Redis/Varnish), and compress media assets to achieve top Google PageSpeed scores.",
  },
  {
    q: "Can WordPress handle enterprise traffic?",
    a: "Yes. When engineered with custom code, object caching, CDN integration, and scalable cloud hosting (like AWS or Kinsta), WordPress seamlessly handles millions of monthly visitors.",
  },
  {
    q: "What is Headless WordPress?",
    a: "Headless WordPress uses WP as a backend Content Management System while serving content to a modern frontend like React or Next.js via REST API or GraphQL, providing ultra-fast page rendering.",
  },
  {
    q: "How do you protect WordPress sites from security threats?",
    a: "We harden WP core files, enforce custom admin login paths, disable XML-RPC, implement two-factor authentication, set up Web Application Firewalls (WAF), and maintain automated daily backups.",
  },
  {
    q: "Can you customize WooCommerce for complex store requirements?",
    a: "Yes, we build custom WooCommerce extensions, custom cart and checkout steps, subscription models, and two-way integrations with third-party ERP/CRM systems.",
  },
];

export default function WordPressDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Custom "
      heroTitleColored="WordPress Development"
      heroTitleSuffix=" Services"
      heroDesc1="We build bespoke, fast, and secure WordPress websites engineered from the ground up without heavy templates or bloated page builders. Our WordPress developers specialize in custom theme coding, Gutenberg block creation, WooCommerce platforms, and headless WordPress setups."
      heroDesc2="Whether you need an enterprise corporate site or a high-converting WooCommerce storefront, our solutions combine intuitive content management with outstanding page speed."
      heroImage="/assets/images/service/web/wordpress-hero.png"
      aboutTitlePrefix="High-Performance "
      aboutTitleColored="WordPress Engineering"
      aboutTitleSuffix=" for Growing Brands"
      aboutDesc1="WordPress powers over 40% of the web. We unlock its full enterprise potential by building custom themes and plugins that deliver exceptional security, rapid load times, and effortless content publishing."
      aboutDesc2="Our custom-coded approach ensures your team can easily manage content while maintaining flawless responsive layouts across desktop and mobile devices."
      aboutImage1="/assets/images/service/web/wordpress-about1.png"
      aboutImage2="/assets/images/service/web/wordpress-about2.png"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services Provided by Our "
      servicesTitleColored="WordPress Experts"
      servicesTitleSuffix=""
      servicesDesc="Explore our comprehensive suite of WordPress engineering solutions tailored for modern businesses."
      servicesList={servicesList}
      scalableTitleLine1="Scalable & Secure"
      scalableTitleLine2="WordPress Platforms"
      scalableTitleLine3="& WooCommerce Stores"
      scalableImage="/assets/images/service/web/wordpress-scalable.png"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix=" for WordPress"
      whyChooseDesc="We combine deep PHP expertise with modern WordPress standards to create fast, secure, and easily manageable web applications."
      whyItems={whyItems}
      whyRightTitle="Tailored WordPress Solutions"
      whyRightDesc1="Our custom WordPress builds allow content editors to publish without breaking design consistency."
      whyRightDesc2="We adhere to official WordPress Coding Standards (WPCS) to guarantee compatibility and security."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our WordPress"
      techStackTitleSuffix=" Stack"
      techLogos={[
        "wordpress",
        "woocommerce",
        "php",
        "mysql",
        "html5",
        "css3",
        "javascript",
        "react",
        "tailwind",
        "figma",
        "search-console",
        "cloudflare",
      ]}
      faqDesc="Clear answers to common questions about custom WordPress theme and plugin development."
      faqs={faqs}
      bannerTitle="Upgrade Your Business With a Custom WordPress Solution"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
