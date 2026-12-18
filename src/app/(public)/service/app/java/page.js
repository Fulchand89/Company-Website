export const metadata = {
  title: "Java Mobile & Backend Development",
  description: "Leverage Java's enterprise-grade stability to build powerful mobile apps, API backends, and server integrations with our expert Java services.",
  alternates: {
    canonical: "https://guptatechweb.com/service/app/java",
  },
  openGraph: {
    title: "Java Mobile & Backend Development | Gupta Tech Web",
    description: "Leverage Java's enterprise-grade stability to build powerful mobile apps, API backends, and server integrations with our expert Java services.",
    url: "https://guptatechweb.com/service/app/java",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Java Mobile & Backend Development | Gupta Tech Web",
    description: "Leverage Java's enterprise-grade stability to build powerful mobile apps, API backends, and server integrations with our expert Java services.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Native Android development and backend API services using Java.",
  "Enterprise-grade security, database connectivity, and transaction management.",
  "Scalable backend systems using Spring Boot, Hibernate, and Microservices.",
  "Robust memory management and multithreaded execution for high concurrency.",
];

const steps = [
  {
    num: "01",
    title: "Enterprise Architecture",
    bullets: ["Database design", "Spring Boot/Java setup", "Security configurations"],
  },
  {
    num: "02",
    title: "Database & API Design",
    bullets: ["RESTful API planning", "PostgreSQL/MySQL schemas", "Hibernate mapping"],
  },
  {
    num: "03",
    title: "Java Development",
    bullets: ["Android client coding", "Backend Spring Boot development", "Security implementation"],
  },
  {
    num: "04",
    title: "Enterprise Testing & Launch",
    bullets: ["Stress testing", "AWS/Cloud deployment", "Play Store submission"],
  },
];

const servicesList = [
  "Java Android App Development",
  "Spring Boot Backend APIs",
  "Enterprise Java Solutions",
  "Database & ORM Integration",
  "Microservices Architecture",
  "Legacy Java App Migration",
  "Java Performance Tuning",
  "Secure Payment Gateways",
];

const whyItems = [
  {
    title: "Enterprise Java Experts",
    desc: "Our engineers build secure, reliable, and object-oriented systems following strict design patterns.",
  },
  {
    title: "Scalable Backends",
    desc: "We build microservices architectures that easily scale to support millions of concurrent mobile clients.",
  },
  {
    title: "Robust Data Integrity",
    desc: "We design database layers with strict constraints, transaction management, and sanitization.",
  },
];

const faqs = [
  {
    q: "Is Java still relevant for mobile development?",
    a: "Yes, Java remains a core language for Android development and is the industry standard for secure, high-concurrency enterprise backend APIs that power mobile apps.",
  },
  {
    q: "What frameworks do you use for Java backend development?",
    a: "We use Spring Boot, Spring Security, Hibernate (JPA), and Apache Maven/Gradle for rapid, secure, and modern Java backend development.",
  },
  {
    q: "Can you connect a Java backend to iOS and React Native apps?",
    a: "Absolutely. We build standard RESTful and GraphQL APIs in Java that can be consumed by iOS, Android, Flutter, React Native, and web apps.",
  },
  {
    q: "How do you ensure data security in Java?",
    a: "We implement OAuth2, JWT, HTTPS, SQL injection prevention, and Spring Security configurations to protect your backend and customer data.",
  },
  {
    q: "Can you optimize legacy Java applications?",
    a: "Yes, we perform JVM tuning, thread analysis, query optimizations, and refactor monolithic Java apps into modern microservices.",
  },
  {
    q: "Do you support cloud deployment for Java apps?",
    a: "Yes, we deploy Java applications in Docker containers on AWS, Google Cloud, Azure, or Heroku, with automated CI/CD pipelines.",
  },
];

export default function JavaDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Java Mobile & "
      heroTitleColored="Backend"
      heroTitleSuffix=" Development"
      heroDesc1="Leverage Java's enterprise-grade stability to build powerful mobile apps, API backends, and server integrations. We harness Java's multi-threading, security, and portability to deliver high-performance enterprise applications."
      heroDesc2="Our Java specialists construct secure API endpoints, robust ORM database layers, and native Android code to power your enterprise digital systems."
      heroImage="/assets/images/service/app/java-hero.png"
      aboutTitlePrefix="What is "
      aboutTitleColored="Java Mobile & Backend"
      aboutTitleSuffix=" Development"
      aboutDesc1="Java has been a cornerstone of enterprise and mobile development for decades. We build native Android applications and robust API backends (using Spring Boot) in Java to ensure exceptional scalability, cross-platform server compatibility, and secure transaction handling."
      aboutDesc2="Its robust memory management, security model, and mature ecosystem make Java the ideal technology for heavy-duty financial, logistics, and enterprise systems."
      aboutImage1="/assets/images/service/app/java-about1.png"
      aboutImage2="/assets/images/service/app/java-about2.png"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services used by our"
      servicesTitleColored="Java"
      servicesTitleSuffix="Developers"
      servicesDesc="Our Java developers deliver scalable, robust, and enterprise-grade mobile apps and backend services tailored to your operations."
      servicesList={servicesList}
      scalableTitleLine1="Powerful & Scalable"
      scalableTitleLine2="Java Mobile & Backend"
      scalableTitleLine3="Development Solutions"
      scalableImage="/assets/images/service/app/java-scalable.png"
      whyChooseTitlePrefix="Why choose"
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Java Development"
      whyChooseDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven Java systems designed to support enterprise-grade mobile application backends."
      whyItems={whyItems}
      whyRightTitle="Java Reliability"
      whyRightDesc1="Building your mobile app and backend on Java ensures a rock-solid, secure, and globally proven foundation that scales with your enterprise needs."
      whyRightDesc2="Our systems offer top-tier performance, microservices capabilities, and high security integration."
      techStackTitlePrefix="Java Tech"
      techStackTitleColored="Stack"
      techStackTitleSuffix="We Use"
      techLogos={[
        "java",
        "spring",
        "kotlin",
        "android",
        "postgresql",
        "mysql",
        "mongodb",
        "redis",
        "graphql",
        "docker",
        "aws",
        "cloudflare",
      ]}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven Java mobile backends designed to accelerate your business growth and maximize online success."
      faqs={faqs}
      bannerTitle="Strategic Java Development Services Designed to Transform Your Business"
    />
  );
}
