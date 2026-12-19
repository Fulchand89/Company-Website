export const metadata = {
  title: "Java Development Services – Web, Mobile & Enterprise",
  description:
    "Gupta Tech Web offers Java development services for web, mobile, and enterprise applications, leveraging multithreading, APIs, and platform-independent architecture.",
  keywords: [
    "java development services",
    "java development company",
    "java mobile application development",
    "java platform independence",
    "java software solutions",
    "java application development",
    "enterprise java solutions",
    "custom java application development",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/app/java",
  },
  openGraph: {
    title: "Java Development Services – Web, Mobile & Enterprise | Gupta Tech Web",
    description:
      "Gupta Tech Web offers Java development services for web, mobile, and enterprise applications, leveraging multithreading, APIs, and platform-independent architecture.",
    url: "https://guptatechweb.com/service/app/java",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Java Development Services – Web, Mobile & Enterprise | Gupta Tech Web",
    description:
      "Gupta Tech Web offers Java development services for web, mobile, and enterprise applications, leveraging multithreading, APIs, and platform-independent architecture.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Platform Independence",
    desc: "Java applications run consistently across multiple operating systems, ensuring flexibility and wider reach for your business.",
  },
  {
    title: "Robust Security",
    desc: "Advanced security features protect applications from vulnerabilities, making Java ideal for enterprise and financial systems.",
  },
  {
    title: "High Performance",
    desc: "Multi-threading and optimized runtime environments enable fast, efficient, and reliable applications.",
  },
  {
    title: "Extensive Ecosystem",
    desc: "Java's rich set of libraries, frameworks, and community support accelerates development and integration.",
  },
  {
    title: "Long-Term Reliability",
    desc: "Mature language with consistent updates, ensuring applications remain maintainable and future-ready.",
  },
];

const steps = [
  {
    num: "01",
    title: "Enterprise Architecture",
    bullets: ["Database & domain modeling", "Spring Boot / Jakarta EE setup", "Security configurations"],
  },
  {
    num: "02",
    title: "API & System Design",
    bullets: ["RESTful API planning", "PostgreSQL & MySQL schemas", "Hibernate ORM mapping"],
  },
  {
    num: "03",
    title: "Java Engineering",
    bullets: ["Multithreaded backend logic", "Android & web modules", "Spring Security integration"],
  },
  {
    num: "04",
    title: "Enterprise Testing & Launch",
    bullets: ["Concurrency stress testing", "AWS & cloud deployment", "Ongoing system monitoring"],
  },
];

const servicesList = [
  {
    title: "Java Web Application Development",
    desc: "Build dynamic, responsive web applications using Java frameworks, ensuring optimal performance, security, and adaptability for diverse business needs.",
  },
  {
    title: "Java Mobile Application Development",
    desc: "Create native and hybrid mobile apps powered by Java, designed for performance, stability, and seamless user experiences on Android devices.",
  },
  {
    title: "Custom Java Application Development",
    desc: "Develop tailored Java applications to address unique business workflows, providing efficiency, scalability, and integration with existing systems.",
  },
  {
    title: "Enterprise Java Solutions",
    desc: "Implement enterprise-grade Java systems for large-scale operations, delivering secure, high-performance applications for mission-critical business processes.",
  },
  {
    title: "Java Software Solutions",
    desc: "Offer end-to-end software solutions using Java, including APIs, cloud-based applications, and enterprise services, ensuring reliability and maintainability.",
  },
  {
    title: "Java System Maintenance Services",
    desc: "Provide ongoing support, bug fixes, and performance optimization to ensure your Java applications remain secure, fast, and up-to-date.",
  },
];

const whyItems = [
  {
    title: "Enterprise Java Specialists",
    desc: "We leverage Spring, Hibernate, and Jakarta EE to build maintainable, secure, and platform-independent Java applications.",
  },
  {
    title: "Multithreaded Scalability",
    desc: "Our Java architectures efficiently handle high concurrency, real-time processing, and mission-critical enterprise workloads.",
  },
  {
    title: "Seamless System Interoperability",
    desc: "We connect Java platforms cleanly with APIs, microservices, Android apps, and legacy enterprise software.",
  },
];

const faqs = [
  {
    q: "Why Choose Gupta Tech Web for Java Development Services?",
    a: "Gupta Tech Web combines technical expertise with business insights to deliver robust, secure, and efficient Java applications. We focus on quality, reliability, and long-term support, ensuring your enterprise benefits from high-performance software solutions.",
  },
  {
    q: "What types of Java applications do you develop?",
    a: "We develop web, mobile, enterprise, and custom Java applications, focusing on performance, security, and maintainability.",
  },
  {
    q: "Can Java applications be integrated with other systems?",
    a: "Yes. Java applications can connect with APIs, microservices, and existing enterprise software, enabling data exchange, system interoperability, and coordinated functionality across platforms.",
  },
  {
    q: "Can Gupta Tech Web support ongoing Java application maintenance?",
    a: "Yes, we provide continuous monitoring, updates, and performance optimization for all Java applications.",
  },
  {
    q: "What industries do you serve with Java solutions?",
    a: "We serve diverse sectors, including finance, healthcare, e-commerce, and enterprise businesses across India.",
  },
];

export default function JavaDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Java "
      heroTitleColored="Development Services"
      heroTitleSuffix=""
      heroDesc1="Enhance your operations with Java development services in India from Gupta Tech Web."
      heroDesc2="Our expert team builds secure, reliable, and high-performance Java applications, web platforms, and enterprise solutions designed to meet the needs of all businesses efficiently."
      heroImage="/assets/images/service/app/java-hero.jpg"
      aboutTitlePrefix="About "
      aboutTitleColored="Java Technology"
      aboutTitleSuffix=""
      aboutDesc1="Java is an object-oriented, class-based programming language designed for platform-independent development. Its key features include automatic memory management (garbage collection), strong type checking, exception handling, and multithreading, making it suitable for large-scale, concurrent, and real-time applications."
      aboutDesc2="Java's extensive standard library, network programming support, and frameworks such as Spring, Hibernate, and Jakarta EE allow developers to build web, mobile, and enterprise applications that are maintainable, secure, and high-performing across diverse operating systems."
      aboutImage1="/assets/images/service/web/backend-architecture-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Benefits of Using Java Technology"
      features={features}
      steps={steps}
      servicesTitlePrefix="Java "
      servicesTitleColored="Services"
      servicesTitleSuffix="We Provide"
      servicesDesc="Gupta Tech Web offers comprehensive Java services for enterprises, covering all aspects of development, deployment, and support."
      servicesList={servicesList}
      scalableTitleLine1="Powerful & Scalable"
      scalableTitleLine2="Java Web, Mobile"
      scalableTitleLine3="& Enterprise Solutions"
      scalableImage="/assets/images/service/web/web-scalable-dark.jpg"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Java"
      whyChooseDesc="Gupta Tech Web combines deep Java engineering expertise with enterprise reliability to build secure, concurrent, and future-ready applications."
      whyItems={whyItems}
      whyRightTitle="Java Reliability & Scale"
      whyRightDesc1="Building on Java's mature ecosystem ensures platform independence, strong security, and predictable performance under load."
      whyRightDesc2="Our team supports microservices, REST APIs, and long-term maintenance across finance, healthcare, e-commerce, and enterprise sectors."
      techStackTitlePrefix="Java Tech "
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
      faqSubtitle="Java Development FAQs"
      faqDesc="Explore common questions about our web, mobile, and enterprise Java development services."
      faqs={faqs}
      bannerTitle="Harness Java Application Capabilities Today!"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
