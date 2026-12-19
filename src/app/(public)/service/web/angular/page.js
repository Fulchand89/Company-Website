export const metadata = {
  title: "Best Angular Development Company",
  description:
    "Gupta Tech Web offers Angular application development services in India to build fast, responsive, and high-performance web applications for modern businesses.",
  keywords: [
    "angular development company india",
    "angular application development",
    "angular web development services",
    "angular frontend development",
    "angular developers india",
    "angular 17 features",
    "custom angular web applications",
    "angular spa development",
    "enterprise angular solutions",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/web/angular",
  },
  openGraph: {
    title: "Best Angular Development Company | Gupta Tech Web",
    description:
      "Gupta Tech Web offers Angular application development services in India to build fast, responsive, and high-performance web applications for modern businesses.",
    url: "https://guptatechweb.com/service/web/angular",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Angular Development Company | Gupta Tech Web",
    description:
      "Gupta Tech Web offers Angular application development services in India to build fast, responsive, and high-performance web applications for modern businesses.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Structured Development Approach",
    desc: "Angular uses a component-based architecture that keeps code organized, making applications easier to manage and maintain.",
  },
  {
    title: "Fast Loading Applications",
    desc: "Angular supports efficient rendering techniques that help improve loading speed and overall performance.",
  },
  {
    title: "Strong Performance",
    desc: "With optimized frameworks and tools, Angular ensures consistent performance even for complex web applications.",
  },
  {
    title: "Reusable Components",
    desc: "Developers can reuse components across projects, saving time and ensuring consistency in design and functionality.",
  },
  {
    title: "Enhanced User Experience",
    desc: "Angular enables the creation of dynamic and interactive interfaces, improving user engagement and navigation.",
  },
];

const steps = [
  {
    num: "01",
    title: "Architecture & Module Planning",
    bullets: ["TypeScript domain structure", "Component hierarchy mapping", "Routing & state planning"],
  },
  {
    num: "02",
    title: "Angular UI Engineering",
    bullets: ["Standalone Angular 17+ components", "RxJS reactive data streams", "Responsive material UI"],
  },
  {
    num: "03",
    title: "API & Enterprise Security",
    bullets: ["REST & GraphQL integration", "Route guards & JWT auth", "Lazy-loaded feature bundles"],
  },
  {
    num: "04",
    title: "Testing & Cloud Deployment",
    bullets: ["Unit & E2E validation", "Bundle performance tuning", "CI/CD production rollout"],
  },
];

const servicesList = [
  {
    title: "Angular Web Application Development",
    desc: "We build secure and responsive web applications using Angular that ensure smooth performance, structured coding, and seamless user interaction across all devices.",
  },
  {
    title: "Single Page Application (SPA) Development",
    desc: "Our Angular SPA development services focus on creating fast-loading applications with dynamic content updates and smooth navigation without page reloads.",
  },
  {
    title: "Custom Angular Web Applications",
    desc: "We develop customized Angular solutions based on business requirements, ensuring flexibility, clean UI structure, and consistent performance.",
  },
  {
    title: "Angular UI Development Services",
    desc: "Our team designs intuitive and responsive user interfaces using Angular to improve usability, engagement, and overall user experience.",
  },
  {
    title: "Enterprise Angular Solutions",
    desc: "We build robust Angular applications for large-scale business operations, ensuring organized architecture and reliable performance.",
  },
  {
    title: "Angular Frontend Development",
    desc: "Our frontend development services focus on building visually appealing and high-performing interfaces that enhance user interaction and responsiveness.",
  },
];

const whyItems = [
  {
    title: "Modern Angular & TypeScript Mastery",
    desc: "Built on TypeScript with Angular 17+ signals and hydration features, our applications deliver strong type safety and rapid rendering.",
  },
  {
    title: "Enterprise-Ready Modular Structure",
    desc: "Component-based architecture and clear dependency injection keep complex dashboards and multi-team codebases cleanly organized.",
  },
  {
    title: "Smooth SPA Navigation & Speed",
    desc: "We implement lazy loading, efficient change detection, and optimized bundling for fast loading Angular applications.",
  },
];

const faqs = [
  {
    q: "Why choose Gupta Tech Web for Angular Development?",
    a: "Gupta Tech Web delivers dynamic, structured, and responsive Angular applications, ensuring high performance and seamless user experience for businesses.",
  },
  {
    q: "Why is Angular used for web development?",
    a: "Gupta Tech Web uses Angular to build fast, organized, and highly responsive web applications with smooth navigation and consistent performance.",
  },
  {
    q: "What types of applications can be built using Angular?",
    a: "With Gupta Tech Web, Angular is used for single page applications, enterprise platforms, dashboards, and interactive websites.",
  },
  {
    q: "Is Angular suitable for large-scale projects?",
    a: "Yes. Gupta Tech Web leverages Angular's structured architecture to develop reliable, enterprise-level applications with strong performance.",
  },
  {
    q: "What are the benefits of Angular frontend development?",
    a: "Gupta Tech Web ensures Angular frontend development delivers responsive designs, enhanced user experience, and efficient, high-performing web applications.",
  },
];

export default function AngularDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Angular "
      heroTitleColored="Development Company"
      heroTitleSuffix="India"
      heroDesc1="Gupta Tech Web delivers reliable Angular application development services for businesses seeking fast and interactive web experiences. Our team builds structured, responsive, and high-performing applications using modern Angular practices."
      heroDesc2="From single page applications to enterprise platforms, we ensure smooth functionality, clean interfaces, and consistent performance across devices."
      heroImage="/assets/images/service/web/angular-hero.webp"
      aboutTitlePrefix="Angular Application Development for "
      aboutTitleColored="Modern Web Solutions"
      aboutTitleSuffix=""
      aboutDesc1="Angular application development has become a preferred choice for building structured and dynamic web applications. Built on TypeScript, Angular supports component-based architecture that simplifies development and improves maintainability while enabling single page applications with smooth navigation and responsive interfaces."
      aboutDesc2="Businesses benefit from faster loading speeds, strong performance, and organized code structure. With features introduced in Angular 17, applications offer improved rendering and enhanced user interaction, making Angular ideal for modern web solutions."
      aboutImage1="/assets/images/service/web/web-about-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Benefits of Angular Development for Web Applications"
      features={features}
      steps={steps}
      servicesTitlePrefix="Angular "
      servicesTitleColored="Development Services"
      servicesTitleSuffix="in India"
      servicesDesc="Gupta Tech Web offers Angular development services focused on building efficient, interactive, and well-structured web applications."
      servicesList={servicesList}
      scalableTitleLine1="Enterprise-Grade"
      scalableTitleLine2="Angular SPAs & Structured"
      scalableTitleLine3="Frontend Architectures"
      scalableImage="/assets/images/service/web/web-scalable-dark.jpg"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Angular"
      whyChooseDesc="We combine deep TypeScript engineering with modern Angular architecture to craft maintainable, scalable enterprise frontends."
      whyItems={whyItems}
      whyRightTitle="Structured Enterprise Angular"
      whyRightDesc1="Our Angular codebases emphasize clean modular separation, strict TypeScript interfaces, and reusable component libraries."
      whyRightDesc2="Whether building an internal operations dashboard or a high-traffic customer portal, we optimize every build for speed and reliability."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our Angular"
      techStackTitleSuffix="Stack"
      techLogos={[
        "angular",
        "typescript",
        "javascript",
        "html5",
        "css3",
        "tailwind",
        "nodejs",
        "dotnet",
        "java",
        "postgresql",
        "docker",
        "cloudflare",
      ]}
      faqSubtitle="Angular Development FAQs"
      faqDesc="Gupta Tech Web specializes in Angular development, helping businesses build modern and interactive web applications. Here are some common questions about our services and Angular's benefits."
      faqs={faqs}
      bannerTitle="Build Powerful Angular Web Applications With Gupta Tech Web"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
