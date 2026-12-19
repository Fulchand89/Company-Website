export const metadata = {
  title: "Flutter App Development Company India",
  description:
    "Looking for a Flutter app development company in India? Gupta Tech Web delivers high-performance mobile apps for Android and iOS with reliable solutions.",
  keywords: [
    "flutter mobile app development company",
    "flutter app development company india",
    "flutter app development services india",
    "cross platform app development flutter",
    "flutter app development solutions",
    "custom flutter app development india",
    "flutter apps for android and ios",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/app/flutter",
  },
  openGraph: {
    title: "Flutter App Development Company India | Gupta Tech Web",
    description:
      "Looking for a Flutter app development company in India? Gupta Tech Web delivers high-performance mobile apps for Android and iOS with reliable solutions.",
    url: "https://guptatechweb.com/service/app/flutter",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flutter App Development Company India | Gupta Tech Web",
    description:
      "Looking for a Flutter app development company in India? Gupta Tech Web delivers high-performance mobile apps for Android and iOS with reliable solutions.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Single Codebase for Multiple Platforms",
    desc: "Flutter allows development for Android and iOS using one codebase, reducing time, effort, and maintenance complexity.",
  },
  {
    title: "Fast Development Process",
    desc: "With ready-to-use components and efficient coding, Flutter enables quicker development cycles and faster time-to-market.",
  },
  {
    title: "Native-Like Performance",
    desc: "Flutter apps deliver smooth performance similar to native applications, ensuring better user experience and responsiveness.",
  },
  {
    title: "Consistent UI Across Devices",
    desc: "The framework ensures uniform design and functionality across different devices, improving brand consistency.",
  },
  {
    title: "Cost-Effective Development",
    desc: "Reduced development effort and maintenance make Flutter a practical choice for businesses looking to manage budgets effectively.",
  },
];

const steps = [
  {
    num: "01",
    title: "Flutter Strategy & Planning",
    bullets: ["Requirements mapping", "Architecture design", "State management setup"],
  },
  {
    num: "02",
    title: "Flutter UI/UX Widget Design",
    bullets: ["Wireframing & layout flow", "Custom Material & Cupertino UI", "Responsive device scaling"],
  },
  {
    num: "03",
    title: "Dart Development & Integration",
    bullets: ["Single codebase logic", "API & database integration", "Offline caching & sync"],
  },
  {
    num: "04",
    title: "QA Testing & App Launch",
    bullets: ["Multi-device QA checks", "Play Store deployment", "App Store submission"],
  },
];

const servicesList = [
  {
    title: "Custom Flutter App Development",
    desc: "We build custom Flutter applications aligned with your business goals. Our approach focuses on functionality, performance, and user experience to ensure your app delivers measurable value and long-term usability.",
  },
  {
    title: "Cross Platform App Development",
    desc: "Develop apps for Android and iOS using a single codebase. This approach reduces development time while maintaining consistent performance, design accuracy, and efficient maintenance across platforms.",
  },
  {
    title: "Flutter UI/UX Development",
    desc: "Our team creates visually appealing and user-friendly interfaces. We focus on layout structure, navigation flow, and responsiveness to ensure users enjoy a smooth and engaging experience.",
  },
  {
    title: "Flutter App Testing & Quality Assurance",
    desc: "We perform detailed testing to ensure your application runs smoothly across devices. From performance checks to bug fixes, we ensure stability, speed, and reliability before launch.",
  },
  {
    title: "Flutter App Maintenance & Support",
    desc: "We provide ongoing support to keep your application updated and secure. Regular monitoring, updates, and improvements help maintain performance and user satisfaction over time.",
  },
  {
    title: "Enterprise Flutter App Solutions",
    desc: "We develop business applications with strong architecture and performance. These apps are designed to handle large user bases, complex features, and long-term operational needs.",
  },
];

const whyItems = [
  {
    title: "Dart & Flutter Specialists",
    desc: "Our engineers master Flutter's widget tree, Bloc and Riverpod state management, and clean cross-platform architecture.",
  },
  {
    title: "Faster Time-to-Market",
    desc: "Using a unified Android and iOS codebase accelerates feature releases while maintaining native-like smoothness.",
  },
  {
    title: "Usability, Speed & Reliability",
    desc: "Every Flutter project is engineered with business objectives and seamless user experience at the core.",
  },
];

const faqs = [
  {
    q: "Why Choose Gupta Tech Web for Flutter App Development?",
    a: "Gupta Tech Web focuses on building high-performance Flutter applications with attention to usability, speed, and reliability. Our team ensures each project is delivered with precision, keeping business objectives and user experience at the core.",
  },
  {
    q: "What is Flutter app development?",
    a: "Flutter app development involves creating mobile applications using a single codebase that runs on both Android and iOS platforms. It simplifies development while maintaining strong performance.",
  },
  {
    q: "Is Flutter suitable for business applications?",
    a: "Yes, Flutter is widely used for business applications due to its flexibility, performance, and ability to support complex features across platforms.",
  },
  {
    q: "Can Flutter apps run on both Android and iOS?",
    a: "Yes, Flutter allows developers to build applications that work efficiently on both Android and iOS using a unified development approach.",
  },
  {
    q: "How secure are Flutter applications?",
    a: "Flutter applications follow modern security practices, including secure data handling and regular updates, ensuring protection against common vulnerabilities.",
  },
];

export default function FlutterDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Flutter App "
      heroTitleColored="Development Company"
      heroTitleSuffix="India"
      heroDesc1="Build powerful mobile applications with a trusted Flutter app development company in India. Gupta Tech Web delivers high-performance apps for Android and iOS using a single codebase, ensuring faster deployment, consistent UI, and reliable functionality."
      heroDesc2="From concept to launch, we help businesses create mobile experiences that users value and return to."
      heroImage="/assets/images/service/app/mobile-showcase-hero.png"
      aboutTitlePrefix="Flutter App Development for "
      aboutTitleColored="High-Performance"
      aboutTitleSuffix="Mobile Applications"
      aboutDesc1="Flutter, developed by Google, is a modern UI toolkit that enables businesses to build applications for multiple platforms using one codebase. Powered by the Dart language, it delivers smooth performance and responsive interfaces while supporting Android and iOS app development with consistent design and speed."
      aboutDesc2="Businesses prefer Flutter for its faster development cycles, reduced cost, and native-like experience. It is ideal for startups, enterprises, and growing brands looking to launch feature-rich applications with strong usability and performance across devices."
      aboutImage1="/assets/images/service/uiux-design-system.png"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Key Benefits of Flutter App Development"
      features={features}
      steps={steps}
      servicesTitlePrefix="Flutter App "
      servicesTitleColored="Development Services"
      servicesTitleSuffix=""
      servicesDesc="Gupta Tech Web provides complete Flutter app development services, covering design, development, testing, and optimization for reliable mobile applications."
      servicesList={servicesList}
      scalableTitleLine1="Powerful & Scalable"
      scalableTitleLine2="Cross-Platform Flutter"
      scalableTitleLine3="Mobile Applications"
      scalableImage="/assets/images/service/app/mobile-cloud-architecture.png"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Flutter"
      whyChooseDesc="We specialize in building secure, scalable, and performance-driven Flutter applications designed to accelerate your business growth and maximize user retention."
      whyItems={whyItems}
      whyRightTitle="Flutter Engineering Excellence"
      whyRightDesc1="Building with Flutter lets you ship cohesive, responsive iOS and Android applications rapidly without duplicating engineering teams."
      whyRightDesc2="Our team handles testing, store compliance, and long-term maintenance so your app scales smoothly with your users."
      techStackTitlePrefix="Flutter Tech "
      techStackTitleColored="Stack"
      techStackTitleSuffix="We Use"
      techLogos={[
        "flutter",
        "dart",
        "firebase",
        "android",
        "ios",
        "typescript",
        "nodejs",
        "graphql",
        "postgresql",
        "mongodb",
        "figma",
        "cloudflare",
      ]}
      faqSubtitle="Flutter App Development FAQs"
      faqDesc="Get clear answers to common questions about Flutter app development and how it supports business growth."
      faqs={faqs}
      bannerTitle="Build faster. Launch smarter. Scale your Flutter app."
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
