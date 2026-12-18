export const metadata = {
  title: "PHP Web Development Services",
  description: "Enterprise PHP 8+ development, custom backend engines, legacy code refactoring, and secure RESTful API engineering.",
  alternates: {
    canonical: "https://guptatechweb.com/service/web/php",
  },
  openGraph: {
    title: "PHP Web Development Services | Gupta Tech Web",
    description: "Enterprise PHP 8+ development, custom backend engines, legacy code refactoring, and secure RESTful API engineering.",
    url: "https://guptatechweb.com/service/web/php",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PHP Web Development Services | Gupta Tech Web",
    description: "Enterprise PHP 8+ development, custom backend engines, legacy code refactoring, and secure RESTful API engineering.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Object-Oriented PHP 8.x architecture with strict typing and JIT compiler performance.",
  "PDO database abstraction layer ensuring protection against SQL injection attacks.",
  "Custom RESTful & GraphQL API development for web and mobile frontends.",
  "Refactoring and upgrading legacy PHP codebases (PHP 5.x/7.x) to modern PHP 8.3.",
];

const steps = [
  {
    num: "01",
    title: "Code Audit & Architecture Setup",
    bullets: ["Legacy codebase review", "Database ERD optimization", "PHP 8.3 environment setup"],
  },
  {
    num: "02",
    title: "OOP PHP Backend Engineering",
    bullets: ["PSR-12 coding standards", "Composer package management", "Object-oriented service layers"],
  },
  {
    num: "03",
    title: "API & Security Layer",
    bullets: ["PDO parameterized queries", "JWT / OAuth2 authentication", "OPcache & Redis caching"],
  },
  {
    num: "04",
    title: "Load Testing & Cloud Launch",
    bullets: ["Apache / Nginx performance tuning", "Automated PHPUnit tests", "CI/CD server rollout"],
  },
];

const servicesList = [
  "Custom PHP Web Application Development",
  "Legacy PHP Codebase Upgrades (PHP 8.3)",
  "PHP RESTful API Engineering",
  "MySQL / PostgreSQL Query Optimization",
  "Custom E-Commerce Engine Development",
  "Web Portal & Dashboard Engineering",
  "PHP Microservices & Middleware Architecture",
  "Ongoing PHP Maintenance & Support",
];

const whyItems = [
  {
    title: "Decades of PHP Mastery",
    desc: "Our senior backend architects have extensive experience building scalable custom PHP systems, enterprise portals, and API integrations.",
  },
  {
    title: "Ironclad Backend Security",
    desc: "We enforce strict OWASP security guidelines, input sanitization, CSRF token validation, and secure session management.",
  },
  {
    title: "High Performance & Low Latency",
    desc: "We optimize OPcache, query execution plans, memory usage, and server response times for maximum throughput.",
  },
];

const faqs = [
  {
    q: "Is PHP still a good choice for modern web development?",
    a: "Yes, modern PHP 8+ includes Just-In-Time (JIT) compilation, strict typing, fibers for concurrency, and attribute syntax, making it faster and more secure than ever before.",
  },
  {
    q: "How do you ensure security in custom PHP applications?",
    a: "We use PDO parameterized queries, CSRF token validation, input sanitization filters, password hashing via Argon2id/Bcrypt, and HTTPS enforcement.",
  },
  {
    q: "Can you upgrade our old legacy PHP site to PHP 8.3?",
    a: "Yes, we audit legacy codebases, replace deprecated functions, fix namespace/class dependencies, and upgrade your system to PHP 8.3 with zero data loss.",
  },
  {
    q: "What database engines do you connect with PHP?",
    a: "We connect PHP backends to MySQL, MariaDB, PostgreSQL, Redis, and MongoDB using secure object-relational mappings or PDO drivers.",
  },
  {
    q: "Do you build custom PHP CMS engines or portals?",
    a: "Yes, we build custom lightweight CMS platforms and enterprise portals tailored specifically to business workflows without third-party template bloat.",
  },
  {
    q: "How do you optimize PHP page loading speed?",
    a: "We enable OPcache, integrate Redis object caching, optimize SQL indexing, utilize HTTP/2 asset delivery, and minimize server execution latency.",
  },
];

export default function PHPDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Custom Modern "
      heroTitleColored="PHP Web Development"
      heroTitleSuffix=" Services"
      heroDesc1="Build robust, secure, and high-performance backend web applications using modern PHP 8+. We specialize in Object-Oriented PHP engineering, custom backend engines, secure database integrations, and legacy code refactoring."
      heroDesc2="Whether you need a bespoke web portal, a microservices API layer, or a complete upgrade of a legacy PHP application, our engineers deliver clean, maintainable code."
      heroImage="/assets/images/service/web/php-hero.png"
      aboutTitlePrefix="Enterprise Backend Engineering With "
      aboutTitleColored="Modern PHP 8+"
      aboutTitleSuffix=""
      aboutDesc1="PHP powers a vast majority of the web's backend infrastructure. We leverage modern PHP 8 features including JIT compilation, strong typing, and PSR standards to construct ultra-fast web backends."
      aboutDesc2="Our custom PHP solutions ensure seamless database connectivity, rapid page generation times, and easy integration with modern frontend frameworks."
      aboutImage1="/assets/images/service/web/php-about1.png"
      aboutImage2="/assets/images/service/web/php-about2.png"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services Provided by Our "
      servicesTitleColored="PHP Developers"
      servicesTitleSuffix=""
      servicesDesc="Explore our comprehensive range of custom PHP backend engineering and modernization solutions."
      servicesList={servicesList}
      scalableTitleLine1="Robust & Fast"
      scalableTitleLine2="Modern PHP 8 Systems"
      scalableTitleLine3="& Custom Web Portals"
      scalableImage="/assets/images/service/web/php-scalable.png"
      whyChooseTitlePrefix="Why Partner With "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix=" for PHP"
      whyChooseDesc="We bring proven PHP architecture experience, strict security standards, and modern performance tuning to every project."
      whyItems={whyItems}
      whyRightTitle="High-Efficiency PHP Backends"
      whyRightDesc1="Our PHP applications follow object-oriented design patterns (SOLID) to guarantee long-term maintainability."
      whyRightDesc2="We implement automated testing suites to verify API endpoints and database integrity prior to cloud deployment."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our PHP"
      techStackTitleSuffix=" Stack"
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
      faqDesc="Clear answers to common technical questions regarding custom PHP backend development and upgrades."
      faqs={faqs}
      bannerTitle="Upgrade Your Platform With Modern PHP 8 Backend Systems"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
