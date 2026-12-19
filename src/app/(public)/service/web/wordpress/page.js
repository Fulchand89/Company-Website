export const metadata = {
  title: "Best WordPress Development Company",
  description:
    "Create responsive, SEO-friendly WordPress websites with Gupta Tech Web — the best WordPress development company for custom solutions.",
  keywords: [
    "wordpress development",
    "wordpress development services",
    "custom wordpress development",
    "wordpress website development",
    "best wordpress development company",
    "wordpress theme customization",
    "wordpress plugin development",
    "wordpress support and maintenance",
    "enterprise wordpress development",
    "seo friendly wordpress website",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/web/wordpress",
  },
  openGraph: {
    title: "Best WordPress Development Company | Gupta Tech Web",
    description:
      "Create responsive, SEO-friendly WordPress websites with Gupta Tech Web — the best WordPress development company for custom solutions.",
    url: "https://guptatechweb.com/service/web/wordpress",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best WordPress Development Company | Gupta Tech Web",
    description:
      "Create responsive, SEO-friendly WordPress websites with Gupta Tech Web — the best WordPress development company for custom solutions.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "SEO-Optimized Structure",
    desc: "WordPress is inherently SEO-friendly with clean code, customizable meta elements, and fast load times — helping your site rank higher in search results.",
  },
  {
    title: "Highly Customizable & Scalable",
    desc: "From custom themes to advanced plugins, WordPress allows infinite customization, making it easy to scale as your business grows.",
  },
  {
    title: "Easy Content Management",
    desc: "With its intuitive admin interface, WordPress empowers you to manage content, images, and media without technical dependencies — saving time and cost.",
  },
  {
    title: "Large Community & Ecosystem Support",
    desc: "One of the biggest advantages of WordPress is its global ecosystem of developers, updates, and security enhancements — ensuring your website stays current and secure.",
  },
  {
    title: "Cost-Effective Website Solution",
    desc: "Compared to fully custom-coded platforms, WordPress development offers powerful features with lower development costs and faster time to market.",
  },
];

const steps = [
  {
    num: "01",
    title: "Strategy & Wireframing",
    bullets: ["Content architecture mapping", "Custom UX wireframing", "SEO URL planning"],
  },
  {
    num: "02",
    title: "Custom Theme & Plugin Dev",
    bullets: ["Bespoke theme coding", "Custom Gutenberg blocks", "Plugin & API integration"],
  },
  {
    num: "03",
    title: "WooCommerce & Mobile Setup",
    bullets: ["Payment gateway setup", "Mobile-first responsiveness", "On-page SEO configuration"],
  },
  {
    num: "04",
    title: "Speed Tuning & Go-Live",
    bullets: ["Security hardening & backups", "Core Web Vitals audit", "Zero-downtime launch"],
  },
];

const servicesList = [
  {
    title: "Custom WordPress Website Development",
    desc: "We design and build bespoke WordPress websites rooted in your brand vision and business objectives — ensuring intuitive user experiences and optimized performance.",
  },
  {
    title: "WordPress Theme Design & Customization",
    desc: "Our experts craft visually stunning themes or customize existing ones to align perfectly with your brand voice and aesthetic requirements.",
  },
  {
    title: "WordPress Plugin Development & Integration",
    desc: "Extend your site's functionality with custom plugins or seamless integrations that enhance usability, performance, and customer engagement.",
  },
  {
    title: "WooCommerce WordPress Development",
    desc: "From catalog setup to payment gateway integration, our WooCommerce solutions help you launch high-converting online stores on the WordPress platform.",
  },
  {
    title: "Responsive & Mobile-First Development",
    desc: "We build WordPress sites that render flawlessly across all devices — improving user engagement and boosting SEO visibility in mobile search.",
  },
  {
    title: "WordPress Support & Maintenance",
    desc: "Ensure website uptime, regular updates, backups, and security checks with our proactive maintenance services for long-term stability and performance.",
  },
];

const whyItems = [
  {
    title: "Clean, Custom-Engineered Code",
    desc: "We build bespoke WordPress themes and plugins without unnecessary bloat, delivering fast load times and high Core Web Vitals scores.",
  },
  {
    title: "SEO-Ready Foundation",
    desc: "Every build incorporates clean semantic markup, schema structure, mobile-first responsiveness, and clean permalink architectures.",
  },
  {
    title: "Enterprise Hardened Security",
    desc: "We enforce firewall rules, automated daily backups, malware monitoring, and proactive core/plugin security maintenance.",
  },
];

const faqs = [
  {
    q: "What types of websites can be built with WordPress?",
    a: "WordPress supports blogs, business sites, portfolios, membership sites, marketplaces, and full-featured eCommerce stores with WooCommerce.",
  },
  {
    q: "How long does a typical WordPress website project take?",
    a: "Completion timelines vary by complexity but most standard WordPress websites are delivered within 4–8 weeks, including design and testing.",
  },
  {
    q: "Will my WordPress website be SEO-friendly?",
    a: "Yes. Gupta Tech Web ensures every WordPress site is optimized with clean code, fast loading speeds, and on-page SEO elements for higher search visibility.",
  },
  {
    q: "Can Gupta Tech Web migrate my existing website to WordPress?",
    a: "Absolutely. Gupta Tech Web handles smooth migrations, including content, images, SEO URLs, and databases, with zero downtime.",
  },
  {
    q: "Does Gupta Tech Web offer ongoing WordPress support?",
    a: "Yes. Their maintenance packages cover updates, backups, security monitoring, and troubleshooting to keep your WordPress site secure and fully functional.",
  },
];

export default function WordPressDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="WordPress "
      heroTitleColored="Development Services"
      heroTitleSuffix=""
      heroDesc1="Build Exceptional WordPress Websites That Perform. At Gupta Tech Web, we craft custom, responsive, and SEO-friendly WordPress websites that engage visitors and enhance online presence."
      heroDesc2="From unique themes and plugins to WooCommerce stores and mobile-ready designs, our websites combine security, speed, and reliability to help your business grow effectively."
      heroImage="/assets/images/service/web/web-hero.jpg"
      aboutTitlePrefix="Understanding "
      aboutTitleColored="WordPress Technology"
      aboutTitleSuffix=""
      aboutDesc1="WordPress has grown far beyond its origins as a blogging platform to become one of the world's most popular content management systems (CMS). Powering over 40% of all websites, it offers flexibility, extensibility, and ease of use for businesses of all sizes — from small blogs and startups to large enterprise portals and eCommerce stores."
      aboutDesc2="With a wide array of themes, plugins, and customization options, WordPress enables the creation of responsive, SEO-friendly websites that deliver strong user engagement. Its secure architecture, regular updates, and large developer ecosystem make it a reliable choice for building websites that are fast, functional, and future-ready."
      aboutImage1="/assets/images/service/web/ecommerce-about-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="What Makes WordPress a Smart Choice"
      features={features}
      steps={steps}
      servicesTitlePrefix="WordPress "
      servicesTitleColored="Solutions"
      servicesTitleSuffix="We Offer"
      servicesDesc="We offer a full range of WordPress solutions designed to create websites that are functional, user-friendly, and optimized for search engines. Our services cover everything from design and development to plugin integration and ongoing support."
      servicesList={servicesList}
      scalableTitleLine1="Scalable & Secure"
      scalableTitleLine2="WordPress Platforms"
      scalableTitleLine3="& WooCommerce Stores"
      scalableImage="/assets/images/service/web/ecommerce-scalable-dark.jpg"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for WordPress"
      whyChooseDesc="We combine deep PHP expertise with modern WordPress standards to create fast, secure, and easily manageable web applications."
      whyItems={whyItems}
      whyRightTitle="Tailored WordPress Solutions"
      whyRightDesc1="Our custom WordPress builds empower your editorial and marketing teams to publish effortlessly without breaking design consistency."
      whyRightDesc2="We adhere to official WordPress Coding Standards to guarantee compatibility, speed, and long-term security."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our WordPress"
      techStackTitleSuffix="Stack"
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
      faqSubtitle="WordPress Development FAQs"
      faqDesc="Here are answers to common questions about WordPress development and why Gupta Tech Web is considered the best WordPress development company."
      faqs={faqs}
      bannerTitle="Transform every visitor into a customer with a WordPress website."
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
