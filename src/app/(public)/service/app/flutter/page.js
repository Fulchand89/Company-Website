export const metadata = {
  title: "Flutter App Development Services",
  description: "Build beautiful, high-performance, and natively compiled multi-platform applications from a single codebase with our expert Flutter development services.",
  alternates: {
    canonical: "https://guptatechweb.com/service/app/flutter",
  },
  openGraph: {
    title: "Flutter App Development Services | Gupta Tech Web",
    description: "Build beautiful, high-performance, and natively compiled multi-platform applications from a single codebase with our expert Flutter development services.",
    url: "https://guptatechweb.com/service/app/flutter",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flutter App Development Services | Gupta Tech Web",
    description: "Build beautiful, high-performance, and natively compiled multi-platform applications from a single codebase with our expert Flutter development services.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Single codebase development for both iOS and Android platforms.",
  "Hot Reload feature for real-time code updates and rapid prototyping.",
  "High-performance rendering engine (Skia/Impeller) for fluid animations.",
  "Rich set of fully customizable Material Design and Cupertino widgets.",
];

const steps = [
  {
    num: "01",
    title: "Flutter Strategy & Planning",
    bullets: ["Requirements mapping", "Architecture design", "Package selection"],
  },
  {
    num: "02",
    title: "UI/UX Widget Design",
    bullets: ["Wireframing", "Widget customization", "Material/Cupertino design"],
  },
  {
    num: "03",
    title: "Dart Development & Integration",
    bullets: ["State management", "API integration", "Local databases"],
  },
  {
    num: "04",
    title: "Multi-Platform Testing & Launch",
    bullets: ["Device testing", "Play Store rollout", "App Store submission"],
  },
];

const servicesList = [
  "Custom Flutter App Development",
  "Cross-Platform App Upgrades",
  "Flutter UI/UX Design",
  "Dart API Integration",
  "Enterprise Flutter Solutions",
  "Flutter Desktop & Web Apps",
  "App Migration to Flutter",
  "Support & Maintenance",
];

const whyItems = [
  {
    title: "Dart & Flutter Experts",
    desc: "Our developers are specialists in state management like Bloc, Provider, and Riverpod.",
  },
  {
    title: "Fast Time-to-Market",
    desc: "We build apps twice as fast by using Flutter's single codebase system.",
  },
  {
    title: "Stunning User Interfaces",
    desc: "We deliver pixel-perfect designs that look native on both iOS and Android.",
  },
];

const faqs = [
  {
    q: "Why should I choose Flutter for my mobile app?",
    a: "Flutter allows you to build for both iOS and Android from one codebase, reducing cost and time-to-market. It offers near-native performance and beautiful, customizable widgets.",
  },
  {
    q: "Is Flutter good for large-scale enterprise apps?",
    a: "Yes, Flutter is highly scalable. Major companies like Google, Alibaba, and BMW use Flutter for their primary mobile apps due to its robustness and performance.",
  },
  {
    q: "What state management do you use in Flutter?",
    a: "We use modern state management solutions like Bloc, Riverpod, or Provider based on the app's complexity and requirements.",
  },
  {
    q: "Can you migrate an existing native app to Flutter?",
    a: "Yes, we can migrate your existing Swift/Kotlin apps to Flutter, preserving your existing database schema and backend APIs.",
  },
  {
    q: "How do you handle offline functionality in Flutter?",
    a: "We implement local databases like Hive, SQLite, or ObjectBox to cache data, allowing the app to work seamlessly offline and sync when online.",
  },
  {
    q: "Do you provide App Store optimization for Flutter apps?",
    a: "Yes, we handle the entire release process, including metadata, descriptions, screenshots, and guidelines compliance for both stores.",
  },
];

export default function FlutterDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Flutter App "
      heroTitleColored="Development"
      heroTitleSuffix=" Services"
      heroDesc1="Build beautiful, high-performance, and natively compiled multi-platform applications from a single codebase. Our expert Flutter developers leverage Dart to deliver apps with seamless user interfaces and fast performance."
      heroDesc2="Our end-to-end Flutter development ensures that your app is secure, highly scalable, and optimized for iOS, Android, web, and desktop. Get a customized multi-platform experience today."
      heroImage="/assets/images/service/app/flutter-hero.png"
      aboutTitlePrefix="What is "
      aboutTitleColored="Flutter App Development"
      aboutTitleSuffix=" & Key Benefits"
      aboutDesc1="Flutter is Google’s open-source framework for building multi-platform applications. By using a single codebase, it dramatically reduces development time and cost while ensuring pixel-perfect designs across iOS and Android."
      aboutDesc2="With customizable widgets and a fast rendering engine, Flutter delivers near-native speeds and high productivity. It is the premier choice for startups and enterprises seeking to build cross-platform apps."
      aboutImage1="/assets/images/service/app/flutter-about1.png"
      aboutImage2="/assets/images/service/app/flutter-about2.png"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services used by our"
      servicesTitleColored="Flutter App"
      servicesTitleSuffix="Developers"
      servicesDesc="Our Flutter developers deliver scalable, robust, and feature-rich cross-platform applications tailored to your business workflows."
      servicesList={servicesList}
      scalableTitleLine1="Powerful & Scalable"
      scalableTitleLine2="Flutter App"
      scalableTitleLine3="Development Solutions"
      scalableImage="/assets/images/service/app/flutter-scalable.png"
      whyChooseTitlePrefix="Why choose"
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Flutter Development"
      whyChooseDesc="We specialize in building secure, scalable, and performance-driven Flutter applications designed to accelerate your business growth and maximize customer engagement."
      whyItems={whyItems}
      whyRightTitle="Flutter Excellence"
      whyRightDesc1="Investing in custom Flutter development allows you to create a unique experience tailored to your mobile users using modern frameworks and widgets."
      whyRightDesc2="Our apps offer top-tier performance, offline capabilities, and high conversion design."
      techStackTitlePrefix="Flutter Tech"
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
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven Flutter apps designed to accelerate your business growth and maximize online success."
      faqs={faqs}
      bannerTitle="Strategic Flutter App Services Designed to Transform Your Business"
    />
  );
}
