export const metadata = {
  title: "React.js Web Development Services",
  description: "Build fast, interactive Single Page Applications (SPAs), dynamic web portals, and custom component libraries with React.js.",
  alternates: {
    canonical: "https://guptatechweb.com/service/web/react",
  },
  openGraph: {
    title: "React.js Web Development Services | Gupta Tech Web",
    description: "Build fast, interactive Single Page Applications (SPAs), dynamic web portals, and custom component libraries with React.js.",
    url: "https://guptatechweb.com/service/web/react",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "React.js Web Development Services | Gupta Tech Web",
    description: "Build fast, interactive Single Page Applications (SPAs), dynamic web portals, and custom component libraries with React.js.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Component-driven modular architecture for maximum code reusability and scalability.",
  "Virtual DOM optimization ensuring 60fps fluid UI interactions and instant state updates.",
  "State management using Redux Toolkit, Zustand, or React Context for complex data flows.",
  "Progressive Web App (PWA) capabilities providing offline support and instant loading.",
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
    bullets: ["Functional React 18 hooks", "Tailwind / CSS-in-JS styling", "TypeScript strict typing"],
  },
  {
    num: "03",
    title: "API & WebSockets Integration",
    bullets: ["TanStack Query caching", "REST & GraphQL hooks", "Socket.io real-time feeds"],
  },
  {
    num: "04",
    title: "Performance QA & Production Build",
    bullets: ["Code splitting & lazy load", "Lighthouse speed audit", "CDN edge deployment"],
  },
];

const servicesList = [
  "Custom React Single Page Applications (SPA)",
  "Enterprise Admin Dashboards & SaaS Portals",
  "Legacy UI Migration to React.js",
  "Redux / Zustand State Architecture Setup",
  "Real-Time WebSockets Integration (Socket.io)",
  "Interactive Data Visualization Dashboards",
  "Progressive Web Application (PWA) Engineering",
  "Custom React Component Library Creation",
];

const whyItems = [
  {
    title: "React Core Specialists",
    desc: "Our developers master custom React 18 hooks, TypeScript integrations, micro-frontends, and state synchronization.",
  },
  {
    title: "Pixel-Perfect Responsive UI",
    desc: "We translate Figma mockups into responsive, accessible UI components that render flawlessly across desktop and mobile devices.",
  },
  {
    title: "Ultra-Fast Rendering Performance",
    desc: "We minimize re-renders through memoization, lazy loading, asset optimization, and efficient DOM diffing.",
  },
];

const faqs = [
  {
    q: "Why choose React.js for web application development?",
    a: "React offers a component-based architecture, efficient Virtual DOM rendering, a massive ecosystem, and high performance, making it the industry standard for interactive web applications.",
  },
  {
    q: "What state management tools do you use in React?",
    a: "We use modern state management solutions including Redux Toolkit, Zustand, React Query (TanStack Query), and Context API based on application complexity.",
  },
  {
    q: "How do you optimize React application performance?",
    a: "We implement code splitting (lazy loading), memoization (useMemo, useCallback), Virtual DOM auditing, image optimization, and bundle size minimization.",
  },
  {
    q: "Can React applications be optimized for search engine indexing (SEO)?",
    a: "Yes. We use Server-Side Rendering (SSR) via Next.js or static site generation (SSG) alongside pre-rendering tools to ensure full SEO search engine compatibility.",
  },
  {
    q: "Do you migrate legacy jQuery or AngularJS applications to modern React?",
    a: "Yes, we perform incremental or complete migrations from legacy frameworks like AngularJS or jQuery to modern React 18+ while preserving back-end connectivity.",
  },
  {
    q: "Can React apps function offline?",
    a: "Yes, by configuring Service Workers and IndexedDB, we convert React applications into Progressive Web Apps (PWAs) that load instantly and operate offline.",
  },
];

export default function ReactDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Modern Dynamic "
      heroTitleColored="React.js Development"
      heroTitleSuffix=" Services"
      heroDesc1="Create lightning-fast, highly responsive Single Page Applications (SPAs) and dynamic web interfaces with our expert React.js development services. We build modular component architectures, robust state management pipelines, and seamless real-time API integrations."
      heroDesc2="From high-traffic customer portals to real-time SaaS dashboards, our React developers engineer frontends that combine pixel-perfect visual design with top technical performance."
      heroImage="/assets/images/service/web/react-hero.png"
      aboutTitlePrefix="Build Interactive &amp; Scalable Web Frontends With "
      aboutTitleColored="React.js"
      aboutTitleSuffix=""
      aboutDesc1="React is the world's most popular JavaScript library for building user interfaces. We leverage its component-based architecture to engineer web applications that react instantaneously to user interactions."
      aboutDesc2="Our React engineering team emphasizes clean code, reusable component libraries, strict TypeScript typing, and seamless integration with RESTful or GraphQL backend services."
      aboutImage1="/assets/images/service/web/react-about1.png"
      aboutImage2="/assets/images/service/web/react-about2.png"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services Provided by Our "
      servicesTitleColored="React.js Developers"
      servicesTitleSuffix=""
      servicesDesc="Explore our full spectrum of custom React.js frontend engineering solutions."
      servicesList={servicesList}
      scalableTitleLine1="Interactive & Fast"
      scalableTitleLine2="React Single Page Apps"
      scalableTitleLine3="& Dynamic Web Dashboards"
      scalableImage="/assets/images/service/web/react-scalable.png"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix=" for React"
      whyChooseDesc="We build scalable, maintainable React web applications engineered for speed, responsiveness, and seamless user interaction."
      whyItems={whyItems}
      whyRightTitle="State-of-the-Art React Engineering"
      whyRightDesc1="Our React codebases follow strict modular principles, ensuring your application remains easy to maintain as it grows."
      whyRightDesc2="We integrate modern CI/CD pipelines to run automated unit tests and deploy React web builds to global CDNs."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our React"
      techStackTitleSuffix=" Stack"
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
      faqDesc="Get clear answers to common technical questions regarding custom React.js web application development."
      faqs={faqs}
      bannerTitle="Power Your Application With Modern React.js Frontends"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
