export const metadata = {
  title: "Laravel Web Development Services",
  description: "Engineer scalable, high-concurrency enterprise web applications using the Laravel PHP framework. Custom APIs, Eloquent ORM, and microservices architecture.",
  alternates: {
    canonical: "https://guptatechweb.com/service/web/laravel",
  },
  openGraph: {
    title: "Laravel Web Development Services | Gupta Tech Web",
    description: "Engineer scalable, high-concurrency enterprise web applications using the Laravel PHP framework. Custom APIs, Eloquent ORM, and microservices architecture.",
    url: "https://guptatechweb.com/service/web/laravel",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Laravel Web Development Services | Gupta Tech Web",
    description: "Engineer scalable, high-concurrency enterprise web applications using the Laravel PHP framework. Custom APIs, Eloquent ORM, and microservices architecture.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Clean MVC architecture ensuring maintainable, modular, and extensible codebases.",
  "Built-in protection against SQL injection, CSRF attacks, and cross-site scripting (XSS).",
  "Eloquent ORM for optimized database queries and expressive relational data modeling.",
  "Asynchronous queue and worker configuration using Redis and Laravel Horizon.",
];

const steps = [
  {
    num: "01",
    title: "Architecture & Schema Setup",
    bullets: ["Database ERD modeling", "Laravel 11 environment config", "Artisan CLI setup"],
  },
  {
    num: "02",
    title: "MVC & API Engineering",
    bullets: ["Custom Eloquent models", "RESTful & GraphQL endpoints", "Role-based ACL permissions"],
  },
  {
    num: "03",
    title: "Frontend & Microservice Bridge",
    bullets: ["Inertia.js / React integration", "Third-party webhook handlers", "Redis caching layer"],
  },
  {
    num: "04",
    title: "Security Audit & Cloud Launch",
    bullets: ["OWASP security validation", "Automated Pest/PHPUnit tests", "Docker & CI/CD deployment"],
  },
];

const servicesList = [
  "Custom Laravel Web Applications",
  "Enterprise ERP & CRM Platforms",
  "Laravel RESTful API Engineering",
  "Laravel Microservices Architecture",
  "Legacy PHP to Laravel Migration",
  "Laravel E-Commerce Systems",
  "Database Query Optimization",
  "Ongoing Maintenance & SLA Support",
];

const whyItems = [
  {
    title: "Certified Laravel Engineers",
    desc: "Our team possesses deep technical expertise in Laravel 11, custom package engineering, and clean domain-driven design.",
  },
  {
    title: "Bank-Grade Security Standards",
    desc: "We implement robust password hashing, encrypted environment configs, automated session revocation, and strict authorization gates.",
  },
  {
    title: "High Concurrency Performance",
    desc: "We optimize database indexes, execute eager loading to avoid N+1 queries, and utilize Redis caching for lightning-fast responses.",
  },
];

const faqs = [
  {
    q: "Why is Laravel preferred for enterprise web applications?",
    a: "Laravel offers an elegant MVC architecture, built-in security features, Eloquent ORM, and a comprehensive ecosystem (Pulse, Horizon, Nova), making it ideal for complex enterprise software.",
  },
  {
    q: "Can Laravel handle high traffic and concurrency?",
    a: "Yes. When paired with Redis caching, database read-replicas, load balancers, and queue workers (Laravel Horizon), Laravel easily scales to handle millions of daily user requests.",
  },
  {
    q: "How do you integrate Laravel with frontend frameworks like React or Vue?",
    a: "We connect Laravel backends with modern frontend frameworks using RESTful JSON APIs, GraphQL, or Inertia.js for a seamless single-page application experience.",
  },
  {
    q: "Do you migrate legacy PHP or CodeIgniter apps to Laravel?",
    a: "Yes, we perform structured migrations from legacy native PHP, CodeIgniter, or Yii to modern Laravel 11 while preserving all existing business logic and database records.",
  },
  {
    q: "What automated testing frameworks do you use for Laravel?",
    a: "We use PHPUnit and Pest PHP to run automated unit, integration, and end-to-end API tests to prevent regressions before code hits production.",
  },
  {
    q: "Do you provide long-term Laravel maintenance and security updates?",
    a: "Yes, we offer ongoing maintenance retainer packages including minor/major framework upgrades, security patching, and server health monitoring.",
  },
];

export default function LaravelDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Enterprise "
      heroTitleColored="Laravel Development"
      heroTitleSuffix=" Services"
      heroDesc1="We engineer enterprise-grade, high-concurrency web applications using Laravel, the leading PHP framework. Our backend systems prioritize MVC architecture, clean Artisan automation, Eloquent ORM performance, and robust RESTful API layers."
      heroDesc2="From custom CRM/ERP platforms to complex SaaS engines and microservices, our senior Laravel developers deliver clean, maintainable code tailored to your exact business requirements."
      heroImage="/assets/images/service/web/web-hero.jpg"
      aboutTitlePrefix="Why Build Your Web Platform With "
      aboutTitleColored="Laravel PHP Framework"
      aboutTitleSuffix=""
      aboutDesc1="Laravel provides an elegant, expressive syntax combined with powerful modern backend infrastructure including object-relational mapping (Eloquent), DB migrations, automated queues, and robust authentication layers."
      aboutDesc2="Our Laravel engineers build secure, modular web applications designed to support thousands of concurrent requests while providing seamless API connectivity to frontend frameworks like React and Vue."
      aboutImage1="/assets/images/service/web/backend-architecture-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services Provided by Our "
      servicesTitleColored="Laravel Developers"
      servicesTitleSuffix=""
      servicesDesc="Explore our specialized Laravel development capabilities built for startups, scaleups, and enterprise businesses."
      servicesList={servicesList}
      scalableTitleLine1="High-Concurrency"
      scalableTitleLine2="Laravel Systems"
      scalableTitleLine3="& API Engines"
      scalableImage="/assets/images/service/database-cloud-hero.jpg"
      whyChooseTitlePrefix="Why Partner With "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix=" for Laravel"
      whyChooseDesc="Our certified PHP and Laravel developers bring deep technical expertise to build scalable, fault-tolerant backend infrastructure."
      whyItems={whyItems}
      whyRightTitle="Scalable Laravel Solutions"
      whyRightDesc1="Laravel powers scalable web applications for global enterprises by leveraging modular packages and clean architecture."
      whyRightDesc2="Our engineering team follows strict PSR coding standards to deliver clean, documented, and easily extensible codebases."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="Powering Laravel"
      techStackTitleSuffix=" Ecosystem"
      techLogos={[
        "laravel",
        "php",
        "mysql",
        "postgresql",
        "redis",
        "vue",
        "react",
        "tailwind",
        "html5",
        "docker",
        "aws",
        "cloudflare",
      ]}
      faqDesc="Get answers to common technical and operational questions regarding custom Laravel web development."
      faqs={faqs}
      bannerTitle="Transform Your Business With Custom Laravel Systems"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
