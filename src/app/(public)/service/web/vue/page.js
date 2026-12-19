export const metadata = {
  title: "Vue JS Development Company in India",
  description:
    "Gupta Tech Web offers Vue JS development services in India to build fast, responsive, and modern web applications for growing businesses.",
  keywords: [
    "vue js development company",
    "vue js development services",
    "vue js web development",
    "vue js application development",
    "vue js software development",
    "single page application development vue js",
    "vue js api integration",
    "vue js migration services",
    "vue js maintenance and support",
    "vue js development company in india",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/web/vue",
  },
  openGraph: {
    title: "Vue JS Development Company in India | Gupta Tech Web",
    description:
      "Gupta Tech Web offers Vue JS development services in India to build fast, responsive, and modern web applications for growing businesses.",
    url: "https://guptatechweb.com/service/web/vue",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vue JS Development Company in India | Gupta Tech Web",
    description:
      "Gupta Tech Web offers Vue JS development services in India to build fast, responsive, and modern web applications for growing businesses.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Lightweight Frontend Framework",
    desc: "Vue JS ensures fast loading web applications with minimal resource usage.",
  },
  {
    title: "Component-Based Development",
    desc: "Reusable UI components improve efficiency and maintain consistency across projects.",
  },
  {
    title: "Reactive User Interfaces",
    desc: "Real-time updates enhance user interaction and overall application experience.",
  },
  {
    title: "Cross Platform Compatibility",
    desc: "Applications perform seamlessly across different devices and browsers.",
  },
  {
    title: "Modern Web Development Technology",
    desc: "Vue JS supports the creation of modern web applications with flexibility and ease of integration.",
  },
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
    bullets: ["Reusable UI components", "Pinia central store setup", "Clean modular coding"],
  },
  {
    num: "03",
    title: "Nuxt SSR & API Integration",
    bullets: ["Nuxt SSR configuration", "Meta tag pre-rendering", "REST & GraphQL API hooks"],
  },
  {
    num: "04",
    title: "Bundle Optimization & Launch",
    bullets: ["Tree-shaking & lazy load", "Cross-browser testing", "Cloud CDN deployment"],
  },
];

const servicesList = [
  {
    title: "Vue JS Software Development",
    desc: "We build robust applications using Vue JS with a focus on clean architecture and optimized functionality.",
  },
  {
    title: "Single Page Application Development Vue JS",
    desc: "Develop smooth and responsive single page applications that ensure seamless navigation and improved user engagement.",
  },
  {
    title: "Vue JS API Integration",
    desc: "Enhance application capabilities by integrating secure and efficient third-party and custom APIs.",
  },
  {
    title: "Vue JS Migration Services",
    desc: "Upgrade your existing systems to Vue JS for improved performance, flexibility, and modern interface design.",
  },
  {
    title: "Vue JS Maintenance and Support",
    desc: "Ensure your application stays updated, secure, and efficient with ongoing monitoring and support.",
  },
  {
    title: "Vue JS Web Development",
    desc: "We create responsive and visually engaging websites using Vue JS, focusing on speed and user experience.",
  },
];

const whyItems = [
  {
    title: "Vue 3 & Nuxt Specialists",
    desc: "Our frontend team builds clean, reactive user interfaces using the Vue 3 Composition API, Pinia, and Nuxt SSR.",
  },
  {
    title: "Ultra-Fast Bundle Delivery",
    desc: "Vue's lightweight library footprint allows us to deliver fast loading web applications with instant page transitions.",
  },
  {
    title: "Cross-Platform Compatibility",
    desc: "We test across modern desktop and mobile browsers so your reactive interfaces stay consistent everywhere.",
  },
];

const faqs = [
  {
    q: "What is Vue JS used for?",
    a: "Vue JS is used to build interactive and modern web applications with fast performance. Gupta Tech Web uses it to deliver efficient digital solutions.",
  },
  {
    q: "Is Vue JS suitable for business websites?",
    a: "Yes, it is ideal for building responsive and user-friendly websites with smooth performance and strong usability.",
  },
  {
    q: "Can Vue JS improve website speed?",
    a: "Yes, its lightweight framework and reactive system ensure faster loading and better performance.",
  },
  {
    q: "Do you provide Vue JS maintenance services?",
    a: "Yes, Gupta Tech Web offers complete maintenance and support to keep applications updated and secure.",
  },
  {
    q: "Is Vue JS suitable for large applications?",
    a: "Yes, it is flexible enough to support both small and large-scale applications efficiently.",
  },
];

export default function VueDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Vue JS "
      heroTitleColored="Development Company"
      heroTitleSuffix=""
      heroDesc1="Build modern, fast, and interactive web applications with a trusted Vue JS development company in India. Gupta Tech Web delivers responsive and high-performing digital solutions using this progressive JavaScript framework."
      heroDesc2="From business websites to complex applications, we focus on performance, usability, and seamless user interaction."
      heroImage="/assets/images/service/uiux-responsive-devices.png"
      aboutTitlePrefix="About "
      aboutTitleColored="Vue JS Development"
      aboutTitleSuffix="Services"
      aboutDesc1="Vue JS is a progressive JavaScript framework widely used for building modern web applications with efficiency and flexibility. It follows a component-based architecture that allows developers to create reusable UI components, making development more structured and easier to manage."
      aboutDesc2="Known for its lightweight frontend framework, Vue JS enables fast loading web applications with smooth and responsive performance. Its reactive user interfaces support real-time updates, enhancing user interaction and engagement across devices."
      aboutImage1="/assets/images/service/web/web-about-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Benefits of Vue JS Development"
      features={features}
      steps={steps}
      servicesTitlePrefix="Vue JS "
      servicesTitleColored="Development Services"
      servicesTitleSuffix="We Offer"
      servicesDesc="At Gupta Tech Web, we provide comprehensive Vue JS development services designed to create reliable, high-performing, and user-friendly web applications for businesses across industries."
      servicesList={servicesList}
      scalableTitleLine1="Progressive & Fast"
      scalableTitleLine2="Vue 3 Web Applications"
      scalableTitleLine3="& Nuxt.js SSR Platforms"
      scalableImage="/assets/images/service/web/web-scalable-dark.jpg"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Vue JS"
      whyChooseDesc="We blend Vue 3 Composition API mastery with Nuxt SSR engineering to deliver fast, scalable frontend applications."
      whyItems={whyItems}
      whyRightTitle="Progressive Vue Architecture"
      whyRightDesc1="Our Vue codebases are structured modularly, ensuring straightforward maintenance and long-term scalability."
      whyRightDesc2="We perform automated testing and performance benchmarks before deploying Vue applications to production servers."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our Vue"
      techStackTitleSuffix="Stack"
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
      faqSubtitle="Vue JS Development FAQs"
      faqDesc="Vue JS is widely used for building modern web applications, and Gupta Tech Web helps businesses leverage this technology effectively."
      faqs={faqs}
      bannerTitle="Create High-Performance Apps With Vue JS Today"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
