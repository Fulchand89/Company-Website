export const metadata = {
  title: "iOS App Development Services",
  description: "Design and build premium native iOS applications for iPhone, iPad, and Apple Watch. Our developers use Swift and SwiftUI to build elegant, high-speed, and secure apps.",
  alternates: {
    canonical: "https://guptatechweb.com/service/app/ios",
  },
  openGraph: {
    title: "iOS App Development Services | Gupta Tech Web",
    description: "Design and build premium native iOS applications for iPhone, iPad, and Apple Watch. Our developers use Swift and SwiftUI to build elegant, high-speed, and secure apps.",
    url: "https://guptatechweb.com/service/app/ios",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "iOS App Development Services | Gupta Tech Web",
    description: "Design and build premium native iOS applications for iPhone, iPad, and Apple Watch. Our developers use Swift and SwiftUI to build elegant, high-speed, and secure apps.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Native Swift & SwiftUI coding for ultra-smooth rendering and performance.",
  "Strict adherence to Apple's Human Interface Guidelines (HIG).",
  "Robust security features including Keychain, FaceID/TouchID, and end-to-end encryption.",
  "Seamless integration with iCloud, Apple Pay, CoreData, and Apple Watch.",
];

const steps = [
  {
    num: "01",
    title: "iOS Architecture Planning",
    bullets: ["Apple Ecosystem strategy", "Swift/SwiftUI selection", "Data structure planning"],
  },
  {
    num: "02",
    title: "HIG-Compliant UI Design",
    bullets: ["Premium visual design", "Navigation patterns", "Apple design elements"],
  },
  {
    num: "03",
    title: "Swift & Xcode Engineering",
    bullets: ["Core coding", "CoreData integration", "Apple API hooks"],
  },
  {
    num: "04",
    title: "App Store Submission",
    bullets: ["Strict App Store guidelines check", "TestFlight beta testing", "App Store Connect release"],
  },
];

const servicesList = [
  "Custom iOS App Development",
  "iPad & Apple Watch Apps",
  "Swift & SwiftUI Coding",
  "Apple Pay & Commerce Apps",
  "Enterprise iOS Solutions",
  "iCloud Cloud Integration",
  "Native iOS UI/UX Design",
  "App Store Connect Submission",
];

const whyItems = [
  {
    title: "Swift & SwiftUI Experts",
    desc: "We construct clean, declarative layouts using SwiftUI and combine them with robust Swift architectures.",
  },
  {
    title: "Premium UI/UX Design",
    desc: "We design sophisticated, clean interfaces that align with Apple's high aesthetic standards.",
  },
  {
    title: "Ironclad App Security",
    desc: "We secure user data with biometrics, certificate pinning, and Apple's secure enclave integration.",
  },
];

const faqs = [
  {
    q: "What is the benefit of native iOS development?",
    a: "Native iOS apps run with maximum performance, fluid animations, and have access to the latest iOS APIs. They are highly secure and provide an elite user experience.",
  },
  {
    q: "Do you use Swift or Objective-C?",
    a: "We use Swift and SwiftUI for all new iOS projects, as they are the modern standards. We only use Objective-C when maintaining or refactoring legacy applications.",
  },
  {
    q: "How do you test iOS apps before releasing them?",
    a: "We use Apple's TestFlight to distribute beta versions to clients and testers, allowing them to test the app on real devices before App Store submission.",
  },
  {
    q: "Can you integrate Apple Pay into the app?",
    a: "Yes, we integrate Apple Pay for secure, single-touch payments in compliance with Apple's merchant requirements.",
  },
  {
    q: "What are Apple's App Store review guidelines?",
    a: "Apple has strict guidelines regarding user privacy, content quality, and security. We design and build our apps from day one to strictly comply with these rules to ensure smooth approval.",
  },
  {
    q: "Do you support iPad and Apple Watch apps?",
    a: "Yes, we design responsive layouts that scale beautifully across iPads, and we develop companion apps for watchOS.",
  },
];

export default function IosDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="iOS App "
      heroTitleColored="Development"
      heroTitleSuffix=" Services"
      heroDesc1="Design and develop premium native iOS applications for iPhone, iPad, and Apple Watch. Our developers use Swift and SwiftUI to build elegant, high-speed, and secure apps that pass Apple's strict review guidelines."
      heroDesc2="We handle everything from UX wireframing aligned with Apple's guidelines to final App Store Connect setup, provisioning profiles, and TestFlight deployment."
      heroImage="/assets/images/service/app/ios-hero.png"
      aboutTitlePrefix="What is "
      aboutTitleColored="iOS App Development"
      aboutTitleSuffix=" & Key Benefits"
      aboutDesc1="iOS development targets Apple's premium user base by leveraging Swift and Xcode. Native iOS apps deliver the highest security standards, fluid animations (60/120fps), and deep integration with Apple's ecosystem including Apple Pay, iCloud, and Siri."
      aboutDesc2="By targeting native iOS execution, we maximize hardware efficiency, memory usage, and battery performance to ensure user-centric premium experiences."
      aboutImage1="/assets/images/service/app/ios-about1.png"
      aboutImage2="/assets/images/service/app/ios-about2.png"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services used by our"
      servicesTitleColored="iOS App"
      servicesTitleSuffix="Developers"
      servicesDesc="Our iOS app developers deliver scalable, robust, and feature-rich iOS applications tailored to your business workflows."
      servicesList={servicesList}
      scalableTitleLine1="Powerful & Scalable"
      scalableTitleLine2="iOS App"
      scalableTitleLine3="Development Solutions"
      scalableImage="/assets/images/service/app/ios-scalable.png"
      whyChooseTitlePrefix="Why choose"
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for iOS App Dev"
      whyChooseDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven iOS applications designed to accelerate your business growth and maximize Apple platform success."
      whyItems={whyItems}
      whyRightTitle="iOS Excellence"
      whyRightDesc1="Investing in custom iOS app development allows you to create a unique experience tailored to your mobile users using modern frameworks and native Swift code."
      whyRightDesc2="Our apps offer top-tier performance, offline capabilities, and high conversion design."
      techStackTitlePrefix="iOS Tech"
      techStackTitleColored="Stack"
      techStackTitleSuffix="We Use"
      techLogos={[
        "ios",
        "swift",
        "firebase",
        "flutter",
        "react-native",
        "typescript",
        "nodejs",
        "graphql",
        "postgresql",
        "mongodb",
        "figma",
        "cloudflare",
      ]}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven iOS applications designed to accelerate your business growth and maximize customer engagement."
      faqs={faqs}
      bannerTitle="Strategic iOS App Services Designed to Transform Your Business"
    />
  );
}
