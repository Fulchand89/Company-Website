export const metadata = {
  title: "Expert PHP Development Company",
  description:
    "Gupta Tech Web crafts PHP solutions that handle complex workflows, secure transactions, and dynamic data, empowering all businesses with reliable web systems.",
  keywords: [
    "php development company",
    "php web development",
    "php development services india",
    "php web development services",
    "php application development",
    "custom php development",
    "php api development",
    "dynamic web applications",
    "database driven web solutions",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/web/php",
  },
  openGraph: {
    title: "Expert PHP Development Company | Gupta Tech Web",
    description:
      "Gupta Tech Web crafts PHP solutions that handle complex workflows, secure transactions, and dynamic data, empowering all businesses with reliable web systems.",
    url: "https://guptatechweb.com/service/web/php",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Expert PHP Development Company | Gupta Tech Web",
    description:
      "Gupta Tech Web crafts PHP solutions that handle complex workflows, secure transactions, and dynamic data, empowering all businesses with reliable web systems.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Flexible Architecture",
    desc: "PHP's modular frameworks allow structured code organization, making maintenance and future updates straightforward.",
  },
  {
    title: "Database Efficiency",
    desc: "With native support for multiple databases, PHP optimizes data-intensive operations for high-traffic websites.",
  },
  {
    title: "Security by Design",
    desc: "Our PHP solutions implement input validation, encryption, and secure session management for enterprise-grade safety.",
  },
  {
    title: "Performance-Driven Systems",
    desc: "PHP applications process requests efficiently, minimizing latency and ensuring a smooth user experience.",
  },
  {
    title: "Ecosystem & Community",
    desc: "A vast open-source ecosystem and mature frameworks allow rapid problem-solving and feature expansion.",
  },
];

const steps = [
  {
    num: "01",
    title: "Code Audit & Architecture Setup",
    bullets: ["Requirements & schema mapping", "Database ERD optimization", "PHP 8+ environment setup"],
  },
  {
    num: "02",
    title: "Modular PHP Backend Engineering",
    bullets: ["Laravel / Symfony patterns", "PSR-12 coding standards", "Object-oriented service layers"],
  },
  {
    num: "03",
    title: "API & Security Layer",
    bullets: ["PDO parameterized queries", "Encrypted session controls", "OPcache & Redis caching"],
  },
  {
    num: "04",
    title: "Load Testing & Cloud Launch",
    bullets: ["Nginx / Apache tuning", "Automated PHPUnit tests", "Zero-downtime deployment"],
  },
];

const servicesList = [
  {
    title: "PHP Web Development",
    desc: "We design interactive, performance-oriented websites with modular backend systems, optimized for both speed and reliability.",
  },
  {
    title: "PHP Application Development",
    desc: "We develop enterprise-level PHP applications that handle complex workflows, integrate multiple data sources, and ensure consistent uptime.",
  },
  {
    title: "Custom PHP Development",
    desc: "Our team builds tailor-made PHP solutions, including unique business logic, personalized modules, and integration with third-party tools.",
  },
  {
    title: "PHP API Development",
    desc: "We create robust APIs that allow seamless communication between systems, enabling scalable and maintainable application ecosystems.",
  },
  {
    title: "PHP CMS Development",
    desc: "From dynamic dashboards to enterprise content systems, we implement PHP-based CMS that simplifies management and enhances user experience.",
  },
  {
    title: "PHP E-Commerce Development",
    desc: "We deliver secure, feature-rich online stores with transaction optimization, inventory management, and reliable backend processes.",
  },
];

const whyItems = [
  {
    title: "Modern Framework Expertise",
    desc: "Our senior backend engineers build clean, maintainable PHP systems using Laravel, Symfony, and object-oriented PHP 8+ patterns.",
  },
  {
    title: "Ironclad Backend Security",
    desc: "We enforce strict input validation, PDO parameterized queries, CSRF protection, and encrypted session management.",
  },
  {
    title: "High Performance & Low Latency",
    desc: "We optimize OPcache, SQL query indexing, memory usage, and server response times for reliable high-traffic execution.",
  },
];

const faqs = [
  {
    q: "Why Choose Gupta Tech Web for PHP Development Company?",
    a: "We focus on building PHP solutions that combine modern frameworks, secure backend architecture, and practical features designed for Indian business needs.",
  },
  {
    q: "How does PHP handle large-scale applications?",
    a: "PHP supports modular architecture and multiple database integrations, allowing applications to manage complex operations without compromising performance.",
  },
  {
    q: "What are the popular PHP frameworks?",
    a: "PHP frameworks like Laravel, Symfony, CodeIgniter, and CakePHP provide structured coding, reusable components, and built-in tools for routing, authentication, and database management. They accelerate development and improve maintainability.",
  },
  {
    q: "Can PHP integrate with modern APIs and SaaS platforms?",
    a: "Yes. PHP allows seamless integration with RESTful APIs, third-party platforms, and cloud services, extending functionality and connectivity.",
  },
  {
    q: "How does PHP ensure secure business operations?",
    a: "PHP provides multiple security layers, including input validation, encrypted sessions, and secure data storage, essential for sensitive applications like e-commerce or finance.",
  },
];

export default function PHPDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="PHP "
      heroTitleColored="Development Company"
      heroTitleSuffix=""
      heroDesc1="At Gupta Tech Web, we leverage PHP to build intelligent, database-driven web solutions for Indian businesses."
      heroDesc2="From dynamic portals to complex backend systems, our approach combines performance, maintainability, and secure architecture, ensuring applications that evolve with your business needs."
      heroImage="/assets/images/service/database-cloud-hero.jpg"
      aboutTitlePrefix="PHP: The Backbone of "
      aboutTitleColored="Dynamic Web Applications"
      aboutTitleSuffix=""
      aboutDesc1="PHP is more than a server-side scripting language—it's a framework for constructing complex, interactive web systems. Its flexibility allows developers to integrate multiple databases, manage asynchronous requests, and implement modular architecture. PHP frameworks like Laravel and Symfony support structured codebases, facilitating rapid feature deployment without compromising reliability."
      aboutDesc2="Beyond traditional websites, PHP powers e-commerce platforms, SaaS solutions, and RESTful APIs, making it a versatile choice for Indian businesses seeking both agility and robustness in digital applications."
      aboutImage1="/assets/images/service/web/backend-architecture-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Why Businesses Choose PHP"
      features={features}
      steps={steps}
      servicesTitlePrefix="Our "
      servicesTitleColored="PHP Development"
      servicesTitleSuffix="Services"
      servicesDesc="Gupta Tech Web offers a full spectrum of PHP services, combining technical depth with practical solutions that solve real business challenges."
      servicesList={servicesList}
      scalableTitleLine1="Robust & Fast"
      scalableTitleLine2="Modern PHP Systems"
      scalableTitleLine3="& Database-Driven Backends"
      scalableImage="/assets/images/service/web/web-scalable-dark.jpg"
      whyChooseTitlePrefix="Why Partner With "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for PHP"
      whyChooseDesc="We bring proven PHP architecture experience, strict security standards, and modern performance tuning to every project."
      whyItems={whyItems}
      whyRightTitle="High-Efficiency PHP Backends"
      whyRightDesc1="Our PHP applications follow clean object-oriented design patterns to guarantee long-term maintainability and agility."
      whyRightDesc2="We implement automated testing suites to verify API endpoints and database integrity prior to cloud deployment."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our PHP"
      techStackTitleSuffix="Stack"
      techLogos={[
        "php",
        "laravel",
        "wordpress",
        "mysql",
        "postgresql",
        "redis",
        "html5",
        "css3",
        "javascript",
        "tailwind",
        "docker",
        "cloudflare",
      ]}
      faqSubtitle="PHP Development FAQs"
      faqDesc="Got questions about PHP development? Here are answers to the most common queries about frameworks, applications, and secure backend solutions."
      faqs={faqs}
      bannerTitle="Secure, Efficient PHP Solutions for You"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
