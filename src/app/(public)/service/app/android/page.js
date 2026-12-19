export const metadata = {
  title: "Android App Development Company in India",
  description:
    "Professional Android app development company in India offering AI-enabled Android mobile app development for startups and growing businesses.",
  keywords: [
    "android app development",
    "android app development company",
    "android application development",
    "android mobile app development",
    "android app development agency",
    "hire android app developers",
    "android development company in india",
    "android app development company in india",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/app/android",
  },
  openGraph: {
    title: "Android App Development Company in India | Gupta Tech Web",
    description:
      "Professional Android app development company in India offering AI-enabled Android mobile app development for startups and growing businesses.",
    url: "https://guptatechweb.com/service/app/android",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Android App Development Company in India | Gupta Tech Web",
    description:
      "Professional Android app development company in India offering AI-enabled Android mobile app development for startups and growing businesses.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "AI-Driven Functionality",
    desc: "Modern Android apps can include AI-powered features that personalize user experiences, provide smart recommendations, and automate interactions.",
  },
  {
    title: "Scalable & Modular Architecture",
    desc: "Apps built with modular components allow faster updates, smoother performance, and easier expansion as business needs grow.",
  },
  {
    title: "High-Speed Performance",
    desc: "With improved mobile networks like 5G, Android apps can deliver faster loading, real-time updates, and seamless user interactions.",
  },
  {
    title: "Advanced Security & Privacy",
    desc: "Features such as secure authentication, encrypted data handling, and privacy-focused design help protect user information.",
  },
  {
    title: "Smart Integration Capabilities",
    desc: "Android apps can connect with payment systems, business platforms, and smart devices to extend functionality and improve service delivery.",
  },
];

const steps = [
  {
    num: "01",
    title: "Requirement & Planning",
    bullets: ["Understand business goals", "Define required features", "Modular architecture setup"],
  },
  {
    num: "02",
    title: "UI/UX Design",
    bullets: ["Simple, easy-to-use interfaces", "Material Design compliance", "Interactive user flows"],
  },
  {
    num: "03",
    title: "App Development",
    bullets: ["Kotlin & Java coding", "AI & smart API integration", "Encrypted data storage"],
  },
  {
    num: "04",
    title: "Testing & Launch",
    bullets: ["Cross-device compatibility QA", "Performance validation", "Google Play Store launch"],
  },
];

const servicesList = [
  {
    title: "Custom Business Android Apps",
    desc: "We build bespoke Android applications tailored around your unique business workflows, customer journeys, and enterprise needs.",
  },
  {
    title: "AI-Enabled Mobile Experiences",
    desc: "Integrate smart recommendations, chatbots, predictive search, and automated interactions directly inside your Android app.",
  },
  {
    title: "E-Commerce & Booking Platforms",
    desc: "High-converting mobile shopping, on-demand service booking, and real-time order tracking apps built for Android users.",
  },
  {
    title: "Kotlin & Java Native Engineering",
    desc: "Stable, high-speed native Android applications engineered with Kotlin, Jetpack Compose, and clean modular architecture.",
  },
  {
    title: "Payment & Enterprise API Sync",
    desc: "Seamless integration with payment gateways, CRM systems, GPS maps, push notifications, and cloud platforms.",
  },
  {
    title: "App Upgrades & Play Store Support",
    desc: "Modernize existing Android apps with new features, updated UI, OS compatibility, and complete Google Play Store management.",
  },
];

const whyItems = [
  {
    title: "Apps Built to Lead the Android Ecosystem",
    desc: "Mobile users spend nearly 90% of their mobile time inside apps—we design intuitive Android apps that earn daily engagement.",
  },
  {
    title: "Cross-Device Compatibility",
    desc: "We engineer responsive layouts tested across diverse Android devices, screen sizes, and OS versions for smooth functionality.",
  },
  {
    title: "Privacy & Security by Design",
    desc: "Every application integrates secure authentication, encrypted storage, and strict privacy safeguards.",
  },
];

const faqs = [
  {
    q: "What types of mobile apps does Gupta Tech Web develop?",
    a: "We develop a wide range of applications including business apps, e-commerce apps, service booking apps, on-demand platforms, enterprise apps, and custom mobile solutions designed around specific business needs.",
  },
  {
    q: "Which technologies are used for Android app development?",
    a: "Android applications are commonly built using technologies such as Kotlin and Java to ensure stable performance and scalability across Android devices.",
  },
  {
    q: "Will the Android app work on all devices?",
    a: "Android apps are developed to support a wide range of devices, screen sizes, and operating system versions, ensuring compatibility and smooth functionality.",
  },
  {
    q: "Can an existing mobile app be upgraded or redesigned?",
    a: "Yes. Existing applications can be upgraded with new features, improved design, better performance, and compatibility with the latest mobile devices and operating systems.",
  },
  {
    q: "Why choose Gupta Tech Web for Android app development?",
    a: "Gupta Tech Web focuses on developing reliable, user-friendly Android applications that support business goals. The team works on building scalable apps with modern features, strong performance, and intuitive user experiences.",
  },
];

export default function AndroidDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Android App "
      heroTitleColored="Development Company"
      heroTitleSuffix="in India"
      heroDesc1="Got an app idea for your business? At Gupta Tech Web, we develop smart Android applications that help businesses connect with customers and simplify services."
      heroDesc2="By integrating AI-powered capabilities and modern development practices, we create reliable mobile apps designed to deliver smooth performance and meaningful user experiences across Android devices."
      heroImage="/assets/images/service/app/mobile-showcase-hero.png"
      aboutTitlePrefix="What is "
      aboutTitleColored="Android App Development"
      aboutTitleSuffix="?"
      aboutDesc1="Android app development is the process of creating mobile applications that run on Android smartphones and tablets. These apps allow businesses to offer services, interact with customers, and manage operations through a mobile platform."
      aboutDesc2="Modern Android apps are designed to be fast, intuitive, and capable of handling features like real-time updates, AI-powered interactions, and secure transactions. With millions of Android users worldwide, it provides a strong opportunity to reach and engage a wider audience."
      aboutImage1="/assets/images/service/uiux-design-system.png"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Benefits & Key Features of Android Applications"
      features={features}
      steps={steps}
      howWeWorkDesc="At Gupta Tech Web, we follow a structured development process to turn app ideas into reliable and user-friendly Android applications."
      servicesTitlePrefix="Why Businesses Need "
      servicesTitleColored="Android Mobile Apps"
      servicesTitleSuffix=""
      servicesDesc="Users spend nearly 90% of their mobile time inside apps rather than web browsers—our Android engineering turns that attention into lasting customer loyalty and streamlined services."
      servicesList={servicesList}
      scalableTitleLine1="Apps Built to Lead"
      scalableTitleLine2="the Android Ecosystem"
      scalableTitleLine3="with AI & Speed"
      scalableDesc="With around 1,000–1,200 new Android apps published daily, standing out requires modular architecture, 5G-ready speed, smart AI personalization, and bulletproof security."
      scalableImage="/assets/images/service/app/mobile-cloud-architecture.png"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Android"
      whyChooseDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven Android applications designed to accelerate your business growth and maximize customer engagement."
      whyItems={whyItems}
      whyRightTitle="Why Businesses Need Mobile Apps"
      whyRightDesc1="Mobile apps have evolved beyond simple tools into intelligent platforms that adapt to user behavior and provide personalized experiences."
      whyRightDesc2="By investing in a well-designed Android application, companies improve accessibility, strengthen customer relationships, and build a stronger digital presence."
      techStackTitlePrefix="Android Tech "
      techStackTitleColored="Stack"
      techStackTitleSuffix="We Use"
      techLogos={[
        "android",
        "kotlin",
        "java",
        "flutter",
        "firebase",
        "openai",
        "graphql",
        "postgresql",
        "mongodb",
        "nodejs",
        "figma",
        "cloudflare",
      ]}
      faqSubtitle="Frequently Asked Questions"
      faqDesc="Explore answers to frequently asked questions about Android app development, including development stages, features, timelines, and support."
      faqs={faqs}
      bannerTitle="Expand Your Reach to Billions of Android Users"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
