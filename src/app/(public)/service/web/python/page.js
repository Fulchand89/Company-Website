export const metadata = {
  title: "Python Web Solutions for Global Businesses",
  description:
    "Gupta Tech Web builds Python web applications, APIs, and backend systems that handle complex data and real-time workflows for companies worldwide.",
  keywords: [
    "python web development",
    "python development company",
    "python development services",
    "python app development",
    "python backend development",
    "web applications with python",
    "python api development",
    "custom python development",
    "python development company in india",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/web/python",
  },
  openGraph: {
    title: "Python Web Solutions for Global Businesses | Gupta Tech Web",
    description:
      "Gupta Tech Web builds Python web applications, APIs, and backend systems that handle complex data and real-time workflows for companies worldwide.",
    url: "https://guptatechweb.com/service/web/python",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Python Web Solutions for Global Businesses | Gupta Tech Web",
    description:
      "Gupta Tech Web builds Python web applications, APIs, and backend systems that handle complex data and real-time workflows for companies worldwide.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Faster Development Cycles",
    desc: "Frameworks like Django and Flask allow rapid application development without compromising quality.",
  },
  {
    title: "Efficient Data Management",
    desc: "Python handles large datasets, multi-database operations, and concurrent requests effectively.",
  },
  {
    title: "Strong Security",
    desc: "Built-in security practices reduce vulnerabilities for applications handling sensitive global data.",
  },
  {
    title: "Flexible Integration",
    desc: "Seamlessly connects with APIs, analytics tools, and cloud services for operational efficiency.",
  },
  {
    title: "Maintainable Architecture",
    desc: "Readable, modular code allows businesses to update or expand applications without disrupting operations.",
  },
];

const steps = [
  {
    num: "01",
    title: "System Architecture & API Spec",
    bullets: ["OpenAPI / Swagger spec design", "Database schema modeling", "Async workflow planning"],
  },
  {
    num: "02",
    title: "Django, Flask & FastAPI Dev",
    bullets: ["Clean Pythonic coding", "SQLAlchemy & Django ORM", "Validation & auth layers"],
  },
  {
    num: "03",
    title: "Data & Cloud Integration",
    bullets: ["Background task queues", "Analytics & AI pipelines", "Cloud API integrations"],
  },
  {
    num: "04",
    title: "Automated QA & Global Launch",
    bullets: ["PyTest automated test suite", "Docker containerization", "AWS / GCP / Azure rollout"],
  },
];

const servicesList = [
  {
    title: "Python Web Development",
    desc: "We create interactive websites and portals with structured architecture, optimized for performance and maintainability.",
  },
  {
    title: "Python Application Development",
    desc: "Enterprise-level applications that manage complex workflows, background tasks, and multi-database operations efficiently.",
  },
  {
    title: "Custom Python Solutions",
    desc: "Business-specific modules and integrations for automation, reporting, and operational efficiency.",
  },
  {
    title: "Python Backend Development",
    desc: "Server-side development handling asynchronous requests, database management, and operational processes for global applications.",
  },
  {
    title: "Python API Development",
    desc: "Secure and high-performance RESTful or GraphQL APIs to integrate internal systems or third-party platforms.",
  },
  {
    title: "Web Applications with Python",
    desc: "Real-time dashboards and data-driven platforms that help companies make informed decisions quickly.",
  },
];

const whyItems = [
  {
    title: "Global Python Engineering",
    desc: "We write clean, readable, and modular Python code using Django, Flask, and FastAPI for multi-region reliability.",
  },
  {
    title: "Data-Driven & AI Ready",
    desc: "We connect modern web applications seamlessly with analytics engines, machine learning pipelines, and cloud services.",
  },
  {
    title: "High-Concurrency Async Pipelines",
    desc: "Using FastAPI and distributed queues, our Python backends handle real-time workflows and concurrent requests smoothly.",
  },
];

const faqs = [
  {
    q: "Why Choose Gupta Tech Web for Python Development?",
    a: "We combine Python expertise with practical solutions to deliver secure, high-performing web applications that support operations across global markets.",
  },
  {
    q: "How does Python support complex, multi-region applications?",
    a: "Python frameworks and asynchronous tools allow smooth handling of concurrent operations, distributed data, and high-volume requests.",
  },
  {
    q: "What are the key frameworks used in Python development?",
    a: "Django offers full-stack development with prebuilt modules; Flask provides minimalistic APIs; FastAPI enables high-speed asynchronous systems for real-time applications.",
  },
  {
    q: "Can Python integrate with cloud platforms and analytics tools?",
    a: "Yes. Python supports integration with AWS, Google Cloud, Azure, and business analytics platforms for seamless global operations.",
  },
  {
    q: "How does Python ensure application security?",
    a: "Through secure session management, encryption, input validation, and framework best practices, Python protects sensitive business and customer data.",
  },
];

export default function PythonDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Python Web "
      heroTitleColored="Development Company"
      heroTitleSuffix=""
      heroDesc1="Gupta Tech Web provides comprehensive Python development solutions for businesses worldwide."
      heroDesc2="We design web applications, backend systems, and APIs capable of handling complex data, automating workflows, and supporting real-time operations using proven frameworks like Django and Flask for secure, high-performing digital solutions."
      heroImage="/assets/images/service/ai-automation-hero.jpg"
      aboutTitlePrefix="About Python: "
      aboutTitleColored="Powering Web Applications"
      aboutTitleSuffix="Globally"
      aboutDesc1="Python is a versatile programming language widely used for backend development, web applications, and data-driven solutions. Its frameworks — Django for structured projects, Flask for lightweight APIs, FastAPI for asynchronous systems — allow businesses to process large volumes of data and manage multi-region operations effectively."
      aboutDesc2="Python supports integration with cloud services, analytics tools, and external APIs, enabling companies to maintain secure, high-performance applications. Its readable syntax and modular structure make code easier to maintain and adapt, providing long-term reliability for businesses operating worldwide."
      aboutImage1="/assets/images/service/web/backend-architecture-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Benefits of Using Python for Businesses"
      features={features}
      steps={steps}
      servicesTitlePrefix="Our "
      servicesTitleColored="Python Development"
      servicesTitleSuffix="Services"
      servicesDesc="Our Python services focus on building practical applications that address real-world business challenges."
      servicesList={servicesList}
      scalableTitleLine1="Asynchronous & Powerful"
      scalableTitleLine2="Python Web Platforms"
      scalableTitleLine3="& Real-Time API Engines"
      scalableImage="/assets/images/service/database-cloud-hero.jpg"
      whyChooseTitlePrefix="Why Partner With "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Python"
      whyChooseDesc="We combine deep backend software architecture experience with proven Python frameworks and cloud tools."
      whyItems={whyItems}
      whyRightTitle="Enterprise Python Architecture"
      whyRightDesc1="Our Python backends are modular, thoroughly tested with PyTest, and documented for rapid team collaboration."
      whyRightDesc2="We deploy Python services using Docker containers and automated CI/CD pipelines across AWS, GCP, and Azure."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our Python"
      techStackTitleSuffix="Stack"
      techLogos={[
        "python",
        "django",
        "fastapi",
        "postgresql",
        "mongodb",
        "redis",
        "react",
        "nextjs",
        "typescript",
        "docker",
        "aws",
        "cloudflare",
      ]}
      faqSubtitle="Python Web Development FAQs"
      faqDesc="Explore how Gupta Tech Web engineers secure, high-performing Python web applications, APIs, and automated workflows."
      faqs={faqs}
      bannerTitle="Unlock Smarter Web Applications Using Python"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
