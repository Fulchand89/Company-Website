export const metadata = {
  title: "Python Web Development Services",
  description: "Enterprise Django applications, high-performance FastAPI microservices, and AI/ML backend integrations engineered with Python.",
  alternates: {
    canonical: "https://guptatechweb.com/service/web/python",
  },
  openGraph: {
    title: "Python Web Development Services | Gupta Tech Web",
    description: "Enterprise Django applications, high-performance FastAPI microservices, and AI/ML backend integrations engineered with Python.",
    url: "https://guptatechweb.com/service/web/python",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Python Web Development Services | Gupta Tech Web",
    description: "Enterprise Django applications, high-performance FastAPI microservices, and AI/ML backend integrations engineered with Python.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Django MVC architecture for enterprise software with ORM security and built-in admin tools.",
  "FastAPI asynchronous microservices engineered for high-throughput REST & GraphQL APIs.",
  "AI/ML integration wrapping PyTorch, TensorFlow, and OpenAI models in scalable API endpoints.",
  "Celery and Redis distributed task queues for heavy background data processing.",
];

const steps = [
  {
    num: "01",
    title: "System Architecture & API Spec",
    bullets: ["OpenAPI / Swagger spec design", "Database schema modeling", "Async workflow planning"],
  },
  {
    num: "02",
    title: "Django / FastAPI Engineering",
    bullets: ["Clean Pythonic coding", "SQLAlchemy / Django ORM", "Pydantic validation layers"],
  },
  {
    num: "03",
    title: "AI Pipeline & Queue Integration",
    bullets: ["Celery background tasks", "AI/ML model inference endpoints", "Redis session caching"],
  },
  {
    num: "04",
    title: "Automated QA & Cloud Launch",
    bullets: ["PyTest automated test suite", "Docker containerization", "AWS ECS / Kubernetes setup"],
  },
];

const servicesList = [
  "Enterprise Django Web Applications",
  "High-Speed FastAPI Microservices",
  "AI & Machine Learning Model API Integration",
  "Asynchronous Background Task Queues (Celery)",
  "Custom Web Scraping & Data Extraction Pipeline",
  "Python Backend Refactoring & Upgrades",
  "Data Analytics & BI Dashboards",
  "Maintenance & AWS Cloud Management",
];

const whyItems = [
  {
    title: "Senior Python Engineers",
    desc: "Our team writes clean, idiomatic Python adhering strictly to PEP 8 standards and asynchronous design patterns.",
  },
  {
    title: "Native AI & Data Integration",
    desc: "We connect modern web frontends directly to custom machine learning models, vector databases, and LLM APIs.",
  },
  {
    title: "High-Concurrency Async Pipelines",
    desc: "Using FastAPI, asyncio, and Celery, we build web backends capable of processing thousands of concurrent requests smoothly.",
  },
];

const faqs = [
  {
    q: "Why choose Python for web backend development?",
    a: "Python offers unmatched readability, a vast library ecosystem, rapid prototyping speed, enterprise frameworks like Django and FastAPI, and native compatibility with AI/ML tools.",
  },
  {
    q: "What is the difference between Django and FastAPI?",
    a: "Django is a full-featured 'batteries-included' framework ideal for complex web applications with ORMs and admin panels, while FastAPI is an ultra-fast, async-native framework specialized for high-concurrency microservices and APIs.",
  },
  {
    q: "How do you integrate AI/ML models into Python web applications?",
    a: "We wrap Machine Learning models (TensorFlow, PyTorch, Scikit-learn, OpenAI APIs) inside asynchronous FastAPI or Celery tasks, exposing clean REST endpoints for frontend consumption.",
  },
  {
    q: "How does Python handle heavy background calculations?",
    a: "We use distributed queue systems like Celery powered by Redis or RabbitMQ to offload heavy calculations, email dispatches, and image processing from the main web server thread.",
  },
  {
    q: "Which databases work best with Python backends?",
    a: "Python integrates seamlessly with PostgreSQL, MySQL, MongoDB, and Redis. We use SQLAlchemy or Django ORM for secure database operations and query optimization.",
  },
  {
    q: "How do you secure Python web applications?",
    a: "We enforce JWT/OAuth2 authentication, strict CORS policies, input validation via Pydantic, environment variable encryption, and SQL injection protection through ORM parameters.",
  },
];

export default function PythonDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Custom "
      heroTitleColored="Python Web &amp; AI Backend"
      heroTitleSuffix=" Development"
      heroDesc1="Build scalable web applications, asynchronous APIs, and AI-powered backends using Python frameworks including Django, FastAPI, and Flask. We construct robust server architectures, machine learning model wrappers, and data processing engines."
      heroDesc2="Our Python engineering team builds enterprise solutions designed for high performance, ironclad security, and seamless cloud integration."
      heroImage="/assets/images/service/web/python-hero.png"
      aboutTitlePrefix="Scalable Web &amp; Intelligent Backends With "
      aboutTitleColored="Python Frameworks"
      aboutTitleSuffix=""
      aboutDesc1="Python is the foundation of modern data science, artificial intelligence, and scalable enterprise web backends. We leverage Django and FastAPI to engineer secure, maintainable web systems tailored to your technical strategy."
      aboutDesc2="From async API development to distributed task processing and LLM integrations, our Python applications deliver reliable server execution at scale."
      aboutImage1="/assets/images/service/web/python-about1.png"
      aboutImage2="/assets/images/service/web/python-about2.png"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services Provided by Our "
      servicesTitleColored="Python Developers"
      servicesTitleSuffix=""
      servicesDesc="Discover our specialized Python development services spanning web applications, APIs, and AI backend pipelines."
      servicesList={servicesList}
      scalableTitleLine1="Asynchronous & Powerful"
      scalableTitleLine2="Python Web Platforms"
      scalableTitleLine3="& AI API Engines"
      scalableImage="/assets/images/service/web/python-scalable.png"
      whyChooseTitlePrefix="Why Partner With "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix=" for Python"
      whyChooseDesc="We combine deep backend software architecture experience with cutting-edge Python async frameworks and AI tools."
      whyItems={whyItems}
      whyRightTitle="Enterprise Python Architecture"
      whyRightDesc1="Our Python backends are modular, thoroughly tested with PyTest, and documented using OpenAPI specs."
      whyRightDesc2="We deploy Python microservices using Docker containers and automated CI/CD pipelines on AWS, GCP, or Azure."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our Python"
      techStackTitleSuffix=" Stack"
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
      faqDesc="Clear answers to common questions about custom Python web application and API engineering."
      faqs={faqs}
      bannerTitle="Accelerate Your Platform With Python & AI Backends"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
