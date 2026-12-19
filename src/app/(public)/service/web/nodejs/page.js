export const metadata = {
  title: "Trusted Node.js Development Company",
  description:
    "Gupta Tech Web is a trusted Node.js development company in India offering web, backend, and API solutions for fast, secure, and reliable applications.",
  keywords: [
    "node.js development company",
    "node.js development company in india",
    "node.js backend development",
    "node.js web development",
    "node.js application development",
    "node.js api development",
    "node.js rest api development",
    "custom node.js development",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/web/nodejs",
  },
  openGraph: {
    title: "Trusted Node.js Development Company | Gupta Tech Web",
    description:
      "Gupta Tech Web is a trusted Node.js development company in India offering web, backend, and API solutions for fast, secure, and reliable applications.",
    url: "https://guptatechweb.com/service/web/nodejs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trusted Node.js Development Company | Gupta Tech Web",
    description:
      "Gupta Tech Web is a trusted Node.js development company in India offering web, backend, and API solutions for fast, secure, and reliable applications.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Fast Performance",
    desc: "Node.js processes multiple requests efficiently using a non-blocking I/O model, resulting in faster application performance.",
  },
  {
    title: "Real-Time Applications",
    desc: "Its event-driven architecture supports real-time features such as chat systems, live updates, and streaming applications.",
  },
  {
    title: "Efficient Development Process",
    desc: "Using JavaScript for both frontend and backend simplifies development and reduces overall complexity.",
  },
  {
    title: "Strong Ecosystem",
    desc: "Node.js offers a wide range of libraries and tools that help in faster development and enhanced functionality.",
  },
  {
    title: "Flexible Usage",
    desc: "It can be used for APIs, web applications, and enterprise solutions, making it suitable for various business needs.",
  },
];

const steps = [
  {
    num: "01",
    title: "Backend & API Architecture",
    bullets: ["Non-blocking concurrency spec", "Database & cache modeling", "REST & WebSocket planning"],
  },
  {
    num: "02",
    title: "Node.js Service Engineering",
    bullets: ["Event-driven server logic", "TypeScript & modular services", "Auth & rate-limiting guards"],
  },
  {
    num: "03",
    title: "API & Real-Time Integration",
    bullets: ["Third-party webhook sync", "Socket.io live event streams", "Redis queue workers"],
  },
  {
    num: "04",
    title: "Load Testing & Cloud Launch",
    bullets: ["Throughput & latency audits", "Docker container orchestration", "Auto-scaling cloud rollout"],
  },
];

const servicesList = [
  {
    title: "Node.js Web Development",
    desc: "We develop fast and responsive web applications that ensure smooth user experience, quick loading speed, and consistent performance across all devices.",
  },
  {
    title: "Node.js Application Development",
    desc: "Our solutions focus on building dynamic applications with strong backend logic and efficient data processing for better functionality and engagement.",
  },
  {
    title: "Node.js Backend Development",
    desc: "We create secure and structured backend systems using server-side JavaScript, ensuring seamless operations and efficient handling of large data.",
  },
  {
    title: "Node.js API Development",
    desc: "Our API development services enable smooth communication between different platforms, ensuring secure and efficient data exchange.",
  },
  {
    title: "Node.js REST API Development",
    desc: "We design REST APIs that improve integration, enhance performance, and support smooth interaction between applications.",
  },
  {
    title: "Custom Node.js Development",
    desc: "We provide custom solutions based on business requirements, ensuring flexibility, performance, and long-term usability.",
  },
];

const whyItems = [
  {
    title: "Non-Blocking Event-Driven Mastery",
    desc: "We build asynchronous server-side JavaScript systems engineered to handle thousands of concurrent user requests smoothly.",
  },
  {
    title: "Unified Full-Stack Velocity",
    desc: "Sharing JavaScript/TypeScript patterns across frontend and backend accelerates delivery and simplifies long-term maintenance.",
  },
  {
    title: "Real-Time & API Reliability",
    desc: "From live chat and streaming feeds to secure REST APIs, our Node.js backends stay resilient under heavy production traffic.",
  },
];

const faqs = [
  {
    q: "Why Choose Gupta Tech Web for Node.js Development?",
    a: "Gupta Tech Web stands out as a reliable Node.js development company in India offering high-performance solutions built with precision and technical expertise. We focus on delivering fast, secure, and efficient applications that support business growth and long-term success.",
  },
  {
    q: "Is Node.js suitable for large-scale and high-traffic applications?",
    a: "Yes, Node.js is capable of handling high-traffic applications due to its event-driven architecture and efficient request handling, making it suitable for platforms with heavy user interaction.",
  },
  {
    q: "What type of applications are best built with Node.js?",
    a: "Node.js is best suited for real-time applications, streaming platforms, APIs, single-page applications, and data-intensive web platforms.",
  },
  {
    q: "Is Node.js a good choice for API development?",
    a: "Yes, Node.js is widely used for API development because it enables fast data processing, lightweight communication, and smooth integration with different platforms.",
  },
  {
    q: "What makes Node.js suitable for real-time web applications?",
    a: "Node.js uses an event-driven architecture and non-blocking I/O model, allowing instant data exchange and efficient handling of multiple user requests, which is essential for real-time applications.",
  },
];

export default function NodejsDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Node.js "
      heroTitleColored="Development Company"
      heroTitleSuffix=""
      heroDesc1="Gupta Tech Web is a leading Node.js development company delivering fast, secure, and high-performance web applications."
      heroDesc2="With strong expertise in server-side JavaScript, we build reliable backend systems and real-time applications that help businesses across India grow with modern digital solutions."
      heroImage="/assets/images/service/web/nodejs-hero.jpg"
      aboutTitlePrefix="Node.js Development for "
      aboutTitleColored="High-Performance"
      aboutTitleSuffix="Web Applications"
      aboutDesc1="Node.js is a JavaScript runtime environment designed for building fast and efficient web applications. It uses a non-blocking I/O model and an event-driven architecture, allowing systems to handle multiple requests simultaneously without slowing down performance."
      aboutDesc2="By enabling server-side JavaScript, Node.js allows developers to use a single language across the entire application stack. It supports smooth integration with APIs, databases, and third-party services for real-time platforms, data-intensive systems, and modern web solutions."
      aboutImage1="/assets/images/service/web/backend-architecture-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Benefits of Node.js Development"
      features={features}
      steps={steps}
      servicesTitlePrefix="Node.js "
      servicesTitleColored="Development Services"
      servicesTitleSuffix=""
      servicesDesc="We offer complete Node.js development services focused on building strong backend systems and high-performance applications for modern business needs."
      servicesList={servicesList}
      scalableTitleLine1="Non-Blocking & Scalable"
      scalableTitleLine2="Node.js Backends"
      scalableTitleLine3="& Real-Time APIs"
      scalableImage="/assets/images/service/database-cloud-hero.jpg"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Node.js"
      whyChooseDesc="We engineer fast, secure, and maintainable server-side JavaScript backends built to scale effortlessly with your user base."
      whyItems={whyItems}
      whyRightTitle="Real-Time Backend Precision"
      whyRightDesc1="Our Node.js architectures pair clean modular layers with strict input validation, token security, and structured logging."
      whyRightDesc2="We deploy containerized microservices on AWS and cloud infrastructure with continuous monitoring and automated CI/CD."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our Node.js"
      techStackTitleSuffix="Stack"
      techLogos={[
        "nodejs",
        "express",
        "typescript",
        "javascript",
        "react",
        "nextjs",
        "postgresql",
        "mongodb",
        "redis",
        "graphql",
        "docker",
        "cloudflare",
      ]}
      faqSubtitle="Node.js Development FAQs"
      faqDesc="Node.js is widely used for building fast and efficient web applications. Here are some common questions to help you understand its features, benefits, and use cases."
      faqs={faqs}
      bannerTitle="Build Powerful Backend with Node.js"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
