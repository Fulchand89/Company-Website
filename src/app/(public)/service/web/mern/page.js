export const metadata = {
  title: "MERN Stack Web Development Services",
  description: "Full-stack MongoDB, Express.js, React.js, and Node.js web applications, SaaS platforms, real-time Socket.io apps, and REST APIs.",
  alternates: {
    canonical: "https://guptatechweb.com/service/web/mern",
  },
  openGraph: {
    title: "MERN Stack Web Development Services | Gupta Tech Web",
    description: "Full-stack MongoDB, Express.js, React.js, and Node.js web applications, SaaS platforms, real-time Socket.io apps, and REST APIs.",
    url: "https://guptatechweb.com/service/web/mern",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MERN Stack Web Development Services | Gupta Tech Web",
    description: "Full-stack MongoDB, Express.js, React.js, and Node.js web applications, SaaS platforms, real-time Socket.io apps, and REST APIs.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "End-to-end JavaScript/TypeScript stack ensuring seamless data handling between client and server.",
  "MongoDB NoSQL document database schema design for scalable horizontal data storage.",
  "Express.js and Node.js asynchronous backend API servers with high request throughput.",
  "Real-time bi-directional messaging and live data feeds powered by WebSockets (Socket.io).",
];

const steps = [
  {
    num: "01",
    title: "Full-Stack Data & API Specs",
    bullets: ["MongoDB schema modeling", "REST API endpoint design", "Authentication strategy"],
  },
  {
    num: "02",
    title: "Express & Node Backend",
    bullets: ["Non-blocking async code", "Mongoose ORM validation", "JWT / Refresh token logic"],
  },
  {
    num: "03",
    title: "React Frontend & State",
    bullets: ["Redux / Zustand integration", "Socket.io real-time listeners", "Responsive UI assembly"],
  },
  {
    num: "04",
    title: "Docker & Cloud Deployment",
    bullets: ["Docker Compose setup", "MongoDB Atlas cluster config", "Automated CI/CD release"],
  },
];

const servicesList = [
  "Custom MERN Web Application Development",
  "Real-Time Chat & Streaming Platforms",
  "Full-Stack SaaS Product Engineering",
  "RESTful & GraphQL API Development",
  "MongoDB Schema & Indexing Optimization",
  "Single-Language Full-Stack Migration",
  "Containerized Microservices (Docker/AWS)",
  "MERN Stack Maintenance & Security",
];

const whyItems = [
  {
    title: "Full-Stack JS Specialists",
    desc: "Our developers master the entire JavaScript/TypeScript ecosystem from server-side Node.js event loops to frontend React component trees.",
  },
  {
    title: "Real-Time Concurrency Mastery",
    desc: "We build live collaborative platforms, chat applications, and dynamic data feeds using WebSockets and event-driven architecture.",
  },
  {
    title: "Scalable Cloud Implementations",
    desc: "We deploy containerized MERN applications using MongoDB Atlas, Redis session stores, and AWS container services.",
  },
];

const faqs = [
  {
    q: "What are the advantages of using the MERN stack?",
    a: "The MERN stack (MongoDB, Express, React, Node) uses JavaScript/TypeScript throughout the entire application stack, enabling faster development cycles, code sharing, high concurrency, and flexible NoSQL data storage.",
  },
  {
    q: "Is the MERN stack suitable for SaaS products?",
    a: "Yes, MERN is one of the most popular choices for building modern SaaS products, real-time dashboards, and collaborative web platforms due to its scalability and reactive UI capabilities.",
  },
  {
    q: "How do you secure Node.js and Express backends?",
    a: "We implement JWT authentication, BCrypt password hashing, Helmet HTTP security headers, CORS domain white-listing, rate limiting, and input validation schemas.",
  },
  {
    q: "How does MongoDB scale with high volumes of data?",
    a: "MongoDB scales horizontally using sharding and replica sets. We optimize MongoDB aggregation pipelines, index queries, and use Mongoose schemas for data validation.",
  },
  {
    q: "Can MERN applications handle real-time notifications and live updates?",
    a: "Yes, we integrate WebSockets (Socket.io) with Node.js and React to push instant, bi-directional live updates, chat messages, and data notifications without page refreshes.",
  },
  {
    q: "How do you deploy MERN stack applications?",
    a: "We containerize the Node API and MongoDB services using Docker containers, deploying them to AWS, Vercel, Heroku, or DigitalOcean with automated CI/CD workflows.",
  },
];

export default function MernDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Full-Stack "
      heroTitleColored="MERN Stack Development"
      heroTitleSuffix=" Services"
      heroDesc1="Build scalable, real-time, single-language web applications with the MERN stack (MongoDB, Express.js, React.js, Node.js). We build end-to-end JavaScript applications featuring JSON REST/GraphQL APIs, dynamic React frontends, and non-blocking Node servers."
      heroDesc2="Whether you are launching a new SaaS startup or modernizing a web portal, our full-stack engineers deliver high-performance MERN platforms tailored to your business goals."
      heroImage="/assets/images/service/web/nodejs-hero.jpg"
      aboutTitlePrefix="Real-Time & Scalable Web Apps With "
      aboutTitleColored="MERN Stack"
      aboutTitleSuffix=""
      aboutDesc1="The MERN stack offers a unified JavaScript development experience. By utilizing JSON natively from database to client UI, MERN eliminates data translation overhead while providing exceptional rendering speed."
      aboutDesc2="Our full-stack developers leverage Node.js event-driven architecture and React functional components to engineer applications capable of serving heavy user traffic effortlessly."
      aboutImage1="/assets/images/service/web/web-about-light.jpg"
      aboutImage2="/assets/images/service/web/backend-architecture-light.jpg"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services Provided by Our "
      servicesTitleColored="MERN Developers"
      servicesTitleSuffix=""
      servicesDesc="Explore our full suite of custom MERN stack software engineering capabilities."
      servicesList={servicesList}
      scalableTitleLine1="Real-Time & Scalable"
      scalableTitleLine2="MERN Web Applications"
      scalableTitleLine3="& Full-Stack SaaS Portals"
      scalableImage="/assets/images/service/database-cloud-hero.jpg"
      whyChooseTitlePrefix="Why Partner With "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix=" for MERN"
      whyChooseDesc="We bring end-to-end JavaScript mastery, clean code standards, and modern cloud deployment frameworks to every project."
      whyItems={whyItems}
      whyRightTitle="Unified MERN Architecture"
      whyRightDesc1="Our MERN codebases feature strict TypeScript interfaces across client and server, minimizing runtime bugs."
      whyRightDesc2="We implement automated integration tests to ensure API endpoints and MongoDB transactions execute reliably."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our MERN"
      techStackTitleSuffix=" Stack"
      techLogos={[
        "mongodb",
        "express",
        "react",
        "nodejs",
        "nextjs",
        "typescript",
        "javascript",
        "tailwind",
        "html5",
        "graphql",
        "docker",
        "cloudflare",
      ]}
      faqDesc="Clear answers to technical and deployment questions regarding custom MERN stack web development."
      faqs={faqs}
      bannerTitle="Build Your Full-Stack SaaS Product With MERN"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
