export const metadata = {
  title: "React Native App Development",
  description: "Build native iOS and Android apps using React and JavaScript. Reach both platforms quickly while maintaining native-grade performance with React Native.",
  alternates: {
    canonical: "https://guptatechweb.com/service/app/react-native",
  },
  openGraph: {
    title: "React Native App Development | Gupta Tech Web",
    description: "Build native iOS and Android apps using React and JavaScript. Reach both platforms quickly while maintaining native-grade performance with React Native.",
    url: "https://guptatechweb.com/service/app/react-native",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "React Native App Development | Gupta Tech Web",
    description: "Build native iOS and Android apps using React and JavaScript. Reach both platforms quickly while maintaining native-grade performance with React Native.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Shared codebase for iOS and Android, saving up to 50% on development costs.",
  "Native UI components for genuine native look, feel, and performance.",
  "Fast Refresh feature for rapid UI prototyping and bug fixing.",
  "Extensive ecosystem of third-party libraries and NPM packages.",
];

const steps = [
  {
    num: "01",
    title: "React Native Strategy",
    bullets: ["Bridge vs Native module analysis", "Tech stack selection", "State management design"],
  },
  {
    num: "02",
    title: "Cross-Platform UI Design",
    bullets: ["Adaptive layout design", "Component prototyping", "Gesture mapping"],
  },
  {
    num: "03",
    title: "JavaScript & React Coding",
    bullets: ["Component development", "Redux/Zustand state management", "Native bridging"],
  },
  {
    num: "04",
    title: "Store Build & Deployment",
    bullets: ["Fastlane configuration", "App Store and Play Store releases"],
  },
];

const servicesList = [
  "React Native App Development",
  "Cross-Platform UI/UX Design",
  "Native Module Bridging",
  "App Migration to React Native",
  "Redux/Zustand Integration",
  "Performance Optimization",
  "React Native Code Audits",
  "App Support & Maintenance",
];

const whyItems = [
  {
    title: "React & JS Masters",
    desc: "Our team consists of expert React developers who build clean, maintainable, component-driven code.",
  },
  {
    title: "Seamless Native Bridging",
    desc: "When native performance is required, we write custom Objective-C/Swift/Kotlin bridges.",
  },
  {
    title: "Optimized Performance",
    desc: "We profile and optimize React Native apps to run at 60fps with minimal memory footprint.",
  },
];

const faqs = [
  {
    q: "Is React Native actually native?",
    a: "Yes. Unlike web-view apps, React Native renders real native components on both iOS and Android, which ensures a look, feel, and performance identical to native apps.",
  },
  {
    q: "Can React Native access device hardware?",
    a: "Yes, it can access the camera, GPS, Bluetooth, contacts, and biometric sensors using standard libraries or custom native bridges.",
  },
  {
    q: "What state management do you use in React Native?",
    a: "We use Redux Toolkit, Zustand, or Context API depending on the app's architecture and complexity.",
  },
  {
    q: "Can we share code between our React website and mobile app?",
    a: "Yes! React Native shares the same component structure and logic patterns as React.js, allowing you to reuse business logic and helper functions.",
  },
  {
    q: "How does React Native perform compared to Flutter?",
    a: "Both offer excellent performance. React Native is preferred for teams with existing JavaScript/React expertise and has a slightly better integration with native platform modules.",
  },
  {
    q: "Do you handle React Native version upgrades?",
    a: "Yes, we specialize in upgrading older React Native versions, resolving library conflicts, and migrating to the latest architecture.",
  },
];

export default function ReactNativeDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="React Native "
      heroTitleColored="App Development"
      heroTitleSuffix=" Services"
      heroDesc1="Build native iOS and Android apps using React and JavaScript. React Native enables faster development with shared code, maintaining native-grade performance and custom UI controls."
      heroDesc2="Our experts craft highly reliable React Native apps that compile to native code, utilizing a single JavaScript codebase to hit both markets efficiently."
      heroImage="/assets/images/service/app/react-native-hero.png"
      aboutTitlePrefix="What is "
      aboutTitleColored="React Native"
      aboutTitleSuffix=" & Key Benefits"
      aboutDesc1="React Native is a popular framework created by Meta that allows developers to write mobile apps in JavaScript and render them using native platform views. It combines the speed of web development with the performance of native applications."
      aboutDesc2="Because React Native bridges your JS code directly to native OS APIs, users experience the exact same look, feel, and performance of native Swift or Kotlin apps."
      aboutImage1="/assets/images/service/app/react-native-about1.png"
      aboutImage2="/assets/images/service/app/react-native-about2.png"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services used by our"
      servicesTitleColored="React Native"
      servicesTitleSuffix="Developers"
      servicesDesc="Our React Native developers deliver scalable, robust, and feature-rich cross-platform apps tailored to your business needs."
      servicesList={servicesList}
      scalableTitleLine1="Powerful & Scalable"
      scalableTitleLine2="React Native"
      scalableTitleLine3="Development Solutions"
      scalableImage="/assets/images/service/app/react-native-scalable.png"
      whyChooseTitlePrefix="Why choose"
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for React Native"
      whyChooseDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven React Native apps designed to accelerate your business growth and maximize platform coverage."
      whyItems={whyItems}
      whyRightTitle="React Native Efficiency"
      whyRightDesc1="Investing in custom React Native development allows you to create a unique experience tailored to your mobile users using modern frameworks and native views."
      whyRightDesc2="Our apps offer top-tier performance, offline capabilities, and high conversion design."
      techStackTitlePrefix="React Native"
      techStackTitleColored="Stack"
      techStackTitleSuffix="We Use"
      techLogos={[
        "react-native",
        "react",
        "typescript",
        "javascript",
        "android",
        "ios",
        "firebase",
        "nodejs",
        "graphql",
        "mongodb",
        "figma",
        "cloudflare",
      ]}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven React Native applications designed to accelerate your business growth and maximize customer engagement."
      faqs={faqs}
      bannerTitle="Strategic React Native Services Designed to Transform Your Business"
    />
  );
}
