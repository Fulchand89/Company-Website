export const metadata = {
  title: "Android App Development Services",
  description: "Develop high-performance, robust, and scalable native Android apps using Kotlin and Java. Our Android apps are custom-designed for Google Play Store success.",
  alternates: {
    canonical: "https://guptatechweb.com/service/app/android",
  },
  openGraph: {
    title: "Android App Development Services | Gupta Tech Web",
    description: "Develop high-performance, robust, and scalable native Android apps using Kotlin and Java. Our Android apps are custom-designed for Google Play Store success.",
    url: "https://guptatechweb.com/service/app/android",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Android App Development Services | Gupta Tech Web",
    description: "Develop high-performance, robust, and scalable native Android apps using Kotlin and Java. Our Android apps are custom-designed for Google Play Store success.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Native Kotlin & Java development for unmatched performance and efficiency.",
  "Full integration with Android system APIs, hardware components, and notifications.",
  "Material Design implementation for modern, intuitive user interfaces.",
  "Optimized layout rendering for a wide range of Android screen sizes and devices.",
];

const steps = [
  {
    num: "01",
    title: "Android App Strategy",
    bullets: ["Target audience analysis", "Device compatibility check", "Architecture setup"],
  },
  {
    num: "02",
    title: "Material UI/UX Design",
    bullets: ["Wireframing", "XML/Jetpack Compose layouts", "Prototyping"],
  },
  {
    num: "03",
    title: "Kotlin/Java Coding",
    bullets: ["Logic implementation", "Room Database setup", "Retrofit API calls"],
  },
  {
    num: "04",
    title: "Play Store Deployment",
    bullets: ["QA testing", "Beta testing", "Google Play Console submission"],
  },
];

const servicesList = [
  "Custom Android App Development",
  "Android Wearable Apps",
  "Enterprise Android Solutions",
  "Android TV App Development",
  "Kotlin & Java Development",
  "API & Backend Integration",
  "Android App Migration",
  "Google Play Store Optimization",
];

const whyItems = [
  {
    title: "Kotlin & Compose Specialists",
    desc: "We use modern tools like Jetpack Compose for faster and cleaner UI development.",
  },
  {
    title: "Fragmented Device Optimization",
    desc: "We test apps across diverse Android devices to ensure consistent layouts and performance.",
  },
  {
    title: "Robust Data Security",
    desc: "We implement Keystore system, encrypted databases, and secure token storage.",
  },
];

const faqs = [
  {
    q: "Why choose native Android over cross-platform?",
    a: "Native Android apps offer maximum performance, faster load times, and direct access to system features (like Bluetooth, background tasks, and sensors) without bridging layers.",
  },
  {
    q: "Which language do you use for Android development?",
    a: "We primarily use Kotlin as recommended by Google for modern Android development, but we also support Java for legacy codebases.",
  },
  {
    q: "How do you test Android apps across so many different devices?",
    a: "We test on a mix of physical devices and cloud testing platforms (like Firebase Test Lab) to cover various screen sizes, OS versions, and hardware specs.",
  },
  {
    q: "Can you integrate Google Maps and GPS features?",
    a: "Yes, we have extensive experience integrating Google Maps SDK, geolocation tracking, geofencing, and route optimization into Android apps.",
  },
  {
    q: "Do you handle push notifications?",
    a: "Yes, we integrate Firebase Cloud Messaging (FCM) to deliver reliable, real-time push notifications to your users.",
  },
  {
    q: "What is your process for publishing to the Play Store?",
    a: "We prepare the app bundle, configure the Play Console listing, set up privacy policies, write descriptions, and manage the Google review process.",
  },
];

export default function AndroidDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Android App "
      heroTitleColored="Development"
      heroTitleSuffix=" Services"
      heroDesc1="Build powerful, native Android applications tailored to your business needs. We use Kotlin and Java to engineer high-performance, secure apps optimized for the Google Play Store."
      heroDesc2="Our developers design and launch scalable Android applications with optimized layouts that look and perform flawlessly across all screen sizes and mobile specifications."
      heroImage="/assets/images/service/app/android-hero.png"
      aboutTitlePrefix="What is Native "
      aboutTitleColored="Android App Development"
      aboutTitleSuffix=" & Key Benefits"
      aboutDesc1="Native Android development utilizes platform-specific tools like Kotlin, Java, and Android Studio to build apps that run directly on the Android operating system. This ensures maximum speed, smooth performance, and complete access to hardware features like camera, GPS, and sensors."
      aboutDesc2="By strictly adhering to Android's Material Design guidelines, we build custom applications that are intuitive and feel familiar to Android users, leading to higher engagement and reviews."
      aboutImage1="/assets/images/service/app/android-about1.png"
      aboutImage2="/assets/images/service/app/android-about2.png"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services used by our"
      servicesTitleColored="Android App"
      servicesTitleSuffix="Developers"
      servicesDesc="Our Android developers deliver scalable, robust, and feature-rich Android applications tailored to your business needs."
      servicesList={servicesList}
      scalableTitleLine1="Powerful & Scalable"
      scalableTitleLine2="Android App"
      scalableTitleLine3="Development Solutions"
      scalableImage="/assets/images/service/app/android-scalable.png"
      whyChooseTitlePrefix="Why choose"
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Android App Dev"
      whyChooseDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven Android applications designed to accelerate your business growth and maximize customer engagement."
      whyItems={whyItems}
      whyRightTitle="Android Dominance"
      whyRightDesc1="Investing in custom Android app development allows you to create a unique experience tailored to your mobile users using modern frameworks and native APIs."
      whyRightDesc2="Our apps offer top-tier performance, offline capabilities, and high conversion design."
      techStackTitlePrefix="Android Tech"
      techStackTitleColored="Stack"
      techStackTitleSuffix="We Use"
      techLogos={[
        "android",
        "kotlin",
        "java",
        "flutter",
        "firebase",
        "graphql",
        "postgresql",
        "mongodb",
        "nodejs",
        "typescript",
        "figma",
        "cloudflare",
      ]}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven Android applications designed to accelerate your business growth and maximize customer engagement."
      faqs={faqs}
      bannerTitle="Strategic Android App Services Designed to Transform Your Business"
    />
  );
}
