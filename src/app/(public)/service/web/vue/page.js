export const metadata = {
  title: "Vue.js Development Services",
  description: "Lightweight Vue 3 web applications, Nuxt.js Server-Side Rendering (SSR), Pinia state management, and custom progressive web frontends.",
  alternates: {
    canonical: "https://guptatechweb.com/service/web/vue",
  },
  openGraph: {
    title: "Vue.js Development Services | Gupta Tech Web",
    description: "Lightweight Vue 3 web applications, Nuxt.js Server-Side Rendering (SSR), Pinia state management, and custom progressive web frontends.",
    url: "https://guptatechweb.com/service/web/vue",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vue.js Development Services | Gupta Tech Web",
    description: "Lightweight Vue 3 web applications, Nuxt.js Server-Side Rendering (SSR), Pinia state management, and custom progressive web frontends.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Vue 3 Composition API ensuring clean code organization, reactivity, and performance.",
  "Nuxt.js Server-Side Rendering (SSR) & Static Site Generation (SSG) for top search engine indexing.",
  "Pinia lightweight state management system providing centralized, reactive data stores.",
  "Small JS bundle size ensuring instant initial load times and high Google PageSpeed scores.",
];

const steps = [
  {
    num: "01",
    title: "Vue Architecture Mapping",
    bullets: ["Figma design translation", "Composition API structure", "State management specs"],
  },
  {
    num: "02",
    title: "Vue 3 & Pinia Development",
    bullets: ["Script setup syntax", "Pinia central store setup", "Reusable UI components"],
  },
  {
    num: "03",
    title: "Nuxt SSR & SEO Integration",
    bullets: ["Nuxt 3 engine setup", "Meta tag pre-rendering", "REST / GraphQL API hooks"],
  },
  {
    num: "04",
    title: "Bundle Optimization & Launch",
    bullets: ["Tree-shaking & lazy load", "Lighthouse performance test", "Cloud CDN deployment"],
  },
];

const servicesList = [
  "Custom Vue 3 Single Page Applications (SPA)",
  "Nuxt.js SSR & SSG Enterprise Websites",
  "Legacy UI Migration to Vue.js",
  "Pinia State Architecture Setup",
  "Interactive Web Dashboards & Portals",
  "Real-Time Vue Applications (WebSockets)",
  "Custom Vue Component Library Development",
  "Ongoing Vue.js Maintenance & Support",
];

const whyItems = [
  {
    title: "Vue 3 & Nuxt Specialists",
    desc: "Our frontend team builds clean, reactive user interfaces using the Vue 3 Composition API and Nuxt 3 SSR engine.",
  },
  {
    title: "Ultra-Fast Bundle Delivery",
    desc: "Vue's lightweight library footprint allows us to deliver blazingly fast web applications with instant page transitions.",
  },
  {
    title: "SEO-Optimized SSR Architecture",
    desc: "Using Nuxt.js Server-Side Rendering, we ensure search engine crawlers easily index your dynamic content.",
  },
];

const faqs = [
  {
    q: "Why choose Vue.js for web application development?",
    a: "Vue.js offers a gentle learning curve, progressive adoption capabilities, lightweight bundle sizes, intuitive templating, and the powerful Vue 3 Composition API, making it exceptional for modern frontends.",
  },
  {
    q: "What are the benefits of using Nuxt.js with Vue?",
    a: "Nuxt.js provides Server-Side Rendering (SSR), Static Site Generation (SSG), automatic routing, optimized code splitting, and out-of-the-box SEO capabilities for Vue 3 applications.",
  },
  {
    q: "How does Pinia improve state management in Vue 3?",
    a: "Pinia is the official, lightweight state management store for Vue 3. It replaces Vuex with a simpler API, full TypeScript support, auto-completion, and modular devtools integration.",
  },
  {
    q: "Can Vue.js be integrated into an existing website or legacy platform?",
    a: "Yes, Vue is designed to be progressively adoptable. We can embed Vue components directly into existing server-rendered HTML pages without rebuilding the entire application.",
  },
  {
    q: "How do you optimize Vue.js application page load speed?",
    a: "We use Nuxt SSR/SSG pre-rendering, tree-shaking, component lazy loading, asset compression, and Pinia store modularization to achieve rapid loading speeds.",
  },
  {
    q: "Do you migrate Vue 2 projects to Vue 3?",
    a: "Yes, we upgrade Vue 2 applications to Vue 3, refactoring Options API components into clean Composition API logic and replacing Vuex with Pinia.",
  },
];

export default function VueDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Modern Progressive "
      heroTitleColored="Vue.js Development"
      heroTitleSuffix=" Services"
      heroDesc1="Engineer lightweight, high-performance web applications and Server-Side Rendered (SSR) sites using Vue 3 and Nuxt.js. We build progressive web applications, Pinia state architectures, and responsive single page applications."
      heroDesc2="Our Vue developers construct clean, reactive web interfaces designed for rapid loading speeds, seamless API connectivity, and outstanding user engagement."
      heroImage="/assets/images/service/web/vue-hero.png"
      aboutTitlePrefix="High-Performance Frontend Engineering With "
      aboutTitleColored="Vue 3 &amp; Nuxt.js"
      aboutTitleSuffix=""
      aboutDesc1="Vue.js is an approachable, performant, and versatile JavaScript framework. We harness Vue 3 and Nuxt to engineer dynamic web interfaces that render instantaneously."
      aboutDesc2="Our Vue engineering team focuses on reusable component architecture, strict TypeScript integration, and SEO-friendly server-side pre-rendering."
      aboutImage1="/assets/images/service/web/vue-about1.png"
      aboutImage2="/assets/images/service/web/vue-about2.png"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services Provided by Our "
      servicesTitleColored="Vue.js Developers"
      servicesTitleSuffix=""
      servicesDesc="Discover our comprehensive suite of Vue.js and Nuxt.js web development solutions."
      servicesList={servicesList}
      scalableTitleLine1="Progressive & Fast"
      scalableTitleLine2="Vue 3 Web Applications"
      scalableTitleLine3="& Nuxt.js SSR Websites"
      scalableImage="/assets/images/service/web/vue-scalable.png"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix=" for Vue"
      whyChooseDesc="We blend Vue 3 Composition API mastery with Nuxt SSR engineering to deliver lightning-fast, scalable frontend applications."
      whyItems={whyItems}
      whyRightTitle="Progressive Vue Architecture"
      whyRightDesc1="Our Vue codebases are structured modularly, ensuring straightforward maintenance and long-term scalability."
      whyRightDesc2="We perform automated unit testing and performance benchmarks before deploying Vue applications to production servers."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our Vue"
      techStackTitleSuffix=" Stack"
      techLogos={[
        "vue",
        "nuxt",
        "typescript",
        "javascript",
        "tailwind",
        "html5",
        "css3",
        "nodejs",
        "laravel",
        "postgresql",
        "mongodb",
        "cloudflare",
      ]}
      faqDesc="Clear answers to common questions about custom Vue 3 and Nuxt.js web application development."
      faqs={faqs}
      bannerTitle="Build Lightning-Fast Web Frontends With Vue 3 & Nuxt"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
