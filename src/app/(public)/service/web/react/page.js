export const metadata = {
  title: "React JS Development Company in India",
  description:
    "Get reliable React JS web development services from Gupta Tech Web. We build high-performance, user-friendly applications for growing businesses.",
  keywords: [
    "react js development company",
    "react js development services",
    "react js web development",
    "react js application development",
    "react js software development",
    "single page application development",
    "react js api integration",
    "react js migration services",
    "react js maintenance and support",
    "react js development company india",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/web/react",
  },
  openGraph: {
    title: "React JS Development Company in India | Gupta Tech Web",
    description:
      "Get reliable React JS web development services from Gupta Tech Web. We build high-performance, user-friendly applications for growing businesses.",
    url: "https://guptatechweb.com/service/web/react",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "React JS Development Company in India | Gupta Tech Web",
    description:
      "Get reliable React JS web development services from Gupta Tech Web. We build high-performance, user-friendly applications for growing businesses.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Fast Performance",
    desc: "React JS uses virtual DOM to update only required elements, ensuring quick loading and smooth interaction.",
  },
  {
    title: "Reusable Components",
    desc: "Component-based architecture allows code reuse, reducing development time and improving consistency.",
  },
  {
    title: "Responsive User Interfaces",
    desc: "Applications adapt easily across devices, providing a consistent experience on mobile, tablet, and desktop.",
  },
  {
    title: "Easy Maintenance",
    desc: "Structured code and modular approach make updates and changes simple and efficient.",
  },
  {
    title: "Strong Ecosystem",
    desc: "React JS has wide community support and tools that help build modern web applications effectively.",
  },
];

const steps = [
  {
    num: "01",
    title: "UI Architecture & Wireframing",
    bullets: ["Figma design translation", "Component tree hierarchy", "State strategy planning"],
  },
  {
    num: "02",
    title: "React Frontend Engineering",
    bullets: ["Reusable UI components", "Tailwind & modern styling", "TypeScript strict typing"],
  },
  {
    num: "03",
    title: "API & State Integration",
    bullets: ["TanStack Query & Redux", "REST & GraphQL hooks", "Real-time data streams"],
  },
  {
    num: "04",
    title: "Performance QA & Production Build",
    bullets: ["Code splitting & lazy load", "Core Web Vitals audit", "CDN edge deployment"],
  },
];

const servicesList = [
  {
    title: "React JS Software Development",
    desc: "We develop robust applications using React JS with clean code and efficient structure for long-term usability.",
  },
  {
    title: "Single Page Application Development",
    desc: "Create fast and seamless single page applications that deliver a smooth browsing experience without reloading pages.",
  },
  {
    title: "React JS API Integration",
    desc: "We integrate third-party and custom APIs to enhance functionality and improve application performance.",
  },
  {
    title: "React JS Migration Services",
    desc: "Upgrade your existing system to React JS for improved speed, performance, and modern interface design.",
  },
  {
    title: "React JS Maintenance and Support",
    desc: "Ensure your application runs smoothly with regular updates, bug fixes, and performance monitoring.",
  },
  {
    title: "React JS Web Development",
    desc: "We build responsive and visually engaging websites using React JS, focusing on user experience and speed.",
  },
];

const whyItems = [
  {
    title: "Component-Based Architecture",
    desc: "We craft modular, reusable UI components that accelerate feature delivery and maintain visual consistency across your entire product.",
  },
  {
    title: "Fast Loading Web Applications",
    desc: "By optimizing virtual DOM updates, bundle splitting, and caching strategies, we ensure smooth, lag-free user interactions.",
  },
  {
    title: "Seamless API & System Integration",
    desc: "We connect React frontends reliably with custom REST APIs, GraphQL endpoints, payment systems, and enterprise backends.",
  },
];

const faqs = [
  {
    q: "What is React JS used for?",
    a: "React JS is used to build dynamic user interfaces and modern web applications with fast performance. At Gupta Tech Web, we use React to create efficient and user-friendly digital solutions.",
  },
  {
    q: "Is React JS good for business websites?",
    a: "Yes, it is ideal for creating responsive and interactive websites with a smooth user experience. Gupta Tech Web ensures every project is optimized for performance and usability.",
  },
  {
    q: "Can React JS improve website speed?",
    a: "Yes, its virtual DOM helps in faster rendering and better performance. Our team at Gupta Tech Web focuses on building fast-loading applications for better user engagement.",
  },
  {
    q: "Do you provide React JS maintenance services?",
    a: "Yes, Gupta Tech Web offers complete maintenance and support to keep your application updated, secure, and running smoothly.",
  },
  {
    q: "Is React JS suitable for large applications?",
    a: "Yes, it is widely used for both small and large-scale applications due to its flexible structure. Gupta Tech Web develops scalable solutions that grow with your business.",
  },
];

export default function ReactDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="React JS "
      heroTitleColored="Development Company"
      heroTitleSuffix=""
      heroDesc1="Build fast, interactive web applications with a trusted React JS development company in India. At Gupta Tech Web, we create responsive interfaces and high-performing applications using modern React frameworks."
      heroDesc2="From dynamic websites to advanced applications, our solutions focus on speed, usability, and seamless user experience."
      heroImage="/assets/images/service/web/react-hero.jpg"
      aboutTitlePrefix="About "
      aboutTitleColored="React JS Development"
      aboutTitleSuffix=""
      aboutDesc1="React JS is a powerful JavaScript library used to build dynamic and responsive user interfaces. It follows a component-based architecture, allowing developers to create reusable UI components that simplify development and improve consistency."
      aboutDesc2="With its virtual DOM and efficient rendering, React JS ensures fast loading web applications and smooth performance across devices. It is widely used for developing modern web applications and single page application development projects."
      aboutImage1="/assets/images/service/web/web-about-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Why React JS is Ideal for Modern Web Applications"
      features={features}
      steps={steps}
      servicesTitlePrefix="Our "
      servicesTitleColored="React JS Development"
      servicesTitleSuffix="Services"
      servicesDesc="At Gupta Tech Web, we offer complete React JS development services designed to build reliable and user-friendly applications for businesses of all sizes."
      servicesList={servicesList}
      scalableTitleLine1="Interactive & Fast"
      scalableTitleLine2="React Single Page Apps"
      scalableTitleLine3="& Modern Web Platforms"
      scalableImage="/assets/images/service/web/web-scalable-dark.jpg"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for React JS"
      whyChooseDesc="We build scalable, maintainable React web applications engineered for speed, responsiveness, and seamless user interaction."
      whyItems={whyItems}
      whyRightTitle="Modern React Engineering"
      whyRightDesc1="Our React codebases follow clean modular principles, ensuring your application remains easy to maintain and extend as your business grows."
      whyRightDesc2="We pair automated testing with edge CDN optimization so your React applications stay fast, secure, and dependable."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our React"
      techStackTitleSuffix="Stack"
      techLogos={[
        "react",
        "nextjs",
        "typescript",
        "javascript",
        "tailwind",
        "html5",
        "css3",
        "nodejs",
        "graphql",
        "postgresql",
        "mongodb",
        "cloudflare",
      ]}
      faqSubtitle="React JS Development FAQs"
      faqDesc="React JS is widely used for building modern web applications, and at Gupta Tech Web, we help businesses leverage its full potential. Here are some common questions clients ask before getting started."
      faqs={faqs}
      bannerTitle="Power Your Business With Advanced React JS Solutions"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
