export const metadata = {
  title: "Mobile Machine Learning Integration",
  description: "Embed smart, AI-driven capabilities like computer vision, NLP, and predictive analytics directly into your mobile applications using CoreML, TensorFlow Lite, and ML Kit.",
  alternates: {
    canonical: "https://guptatechweb.com/service/app/machine-learning",
  },
  openGraph: {
    title: "Mobile Machine Learning Integration | Gupta Tech Web",
    description: "Embed smart, AI-driven capabilities like computer vision, NLP, and predictive analytics directly into your mobile applications using CoreML, TensorFlow Lite, and ML Kit.",
    url: "https://guptatechweb.com/service/app/machine-learning",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile Machine Learning Integration | Gupta Tech Web",
    description: "Embed smart, AI-driven capabilities like computer vision, NLP, and predictive analytics directly into your mobile applications using CoreML, TensorFlow Lite, and ML Kit.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "On-device AI integration (TensorFlow Lite, CoreML, Google ML Kit) for instant processing.",
  "Cloud AI API integrations (OpenAI, AWS, Google Cloud AI) for complex LLM tasks.",
  "Real-time computer vision, object detection, and face recognition capabilities.",
  "Natural Language Processing (NLP) for chatbots, speech-to-text, and translation.",
];

const steps = [
  {
    num: "01",
    title: "AI Use Case Discovery",
    bullets: ["Identify ML requirements", "Evaluate on-device vs cloud models", "Data privacy setup"],
  },
  {
    num: "02",
    title: "Model Training & Optimization",
    bullets: ["Train custom models or select pre-trained ones", "Optimize for mobile constraints"],
  },
  {
    num: "03",
    title: "Mobile App Integration",
    bullets: ["CoreML/TFLite integration", "API gateway configuration", "Offline processing setup"],
  },
  {
    num: "04",
    title: "QA & Model Validation",
    bullets: ["Verify model accuracy", "Performance profiling", "CPU/battery usage optimization"],
  },
];

const servicesList = [
  "On-Device ML Integration",
  "Computer Vision & Face ID",
  "Natural Language Processing",
  "Predictive Analytics Apps",
  "Cloud AI API Integration",
  "TensorFlow Lite & CoreML Dev",
  "Speech Recognition Solutions",
  "Recommendation Engines",
];

const whyItems = [
  {
    title: "AI & Mobile Specialists",
    desc: "We bridge the gap between complex data science models and mobile app engineering.",
  },
  {
    title: "Performance Optimized",
    desc: "We optimize models specifically for mobile hardware to prevent battery drain and app lag.",
  },
  {
    title: "Privacy-First Architecture",
    desc: "Whenever possible, we use on-device models so user data never leaves the phone.",
  },
];

const faqs = [
  {
    q: "Does on-device ML work without an internet connection?",
    a: "Yes! By embedding optimized models directly inside the app package using TensorFlow Lite or CoreML, predictions can run entirely offline.",
  },
  {
    q: "Will machine learning make my app slow or drain the battery?",
    a: "We focus on model quantization and hardware acceleration (using GPU and Neural Engine) to ensure models run efficiently with minimal battery impact.",
  },
  {
    q: "What pre-trained models can we integrate?",
    a: "We integrate Google ML Kit, OpenAI API, face meshes, object detectors, barcode scanners, and language translators for rapid deployment.",
  },
  {
    q: "Can we build a custom AI chatbot inside our app?",
    a: "Yes, we can integrate OpenAI's ChatGPT, Claude, or local LLMs to create intelligent, contextual chatbots for customer support or user engagement.",
  },
  {
    q: "What is CoreML and TensorFlow Lite?",
    a: "CoreML is Apple's machine learning framework optimized for Apple devices. TensorFlow Lite is Google's lightweight framework for on-device inference on Android and iOS.",
  },
  {
    q: "How do you protect model intellectual property?",
    a: "We implement encryption and server-side authentication strategies to protect custom models from being extracted from the app package.",
  },
];

export default function MachineLearningPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Mobile "
      heroTitleColored="Machine Learning"
      heroTitleSuffix=" Integration"
      heroDesc1="Add intelligence, predictive analytics, and smart features to your mobile applications. We integrate on-device and cloud-based AI/ML models to create smart, personalized user experiences."
      heroDesc2="Our expert mobile AI engineers use state-of-the-art neural engines and on-device optimization to deliver smart predictions, computer vision, and NLP with zero lag."
      heroImage="/assets/images/service/ai-automation-hero.jpg"
      aboutTitlePrefix="What is "
      aboutTitleColored="Mobile Machine Learning"
      aboutTitleSuffix=" & Key Benefits"
      aboutDesc1="Mobile Machine Learning integrates AI models directly into mobile apps. By utilizing frameworks like CoreML, TensorFlow Lite, and ML Kit, we enable apps to perform image recognition, natural language processing, and real-time predictions directly on the device with low latency and high privacy."
      aboutDesc2="This on-device capability reduces bandwidth costs, ensures offline availability, and provides robust security for sensitive user datasets."
      aboutImage1="/assets/images/service/web/backend-architecture-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services used by our"
      servicesTitleColored="Mobile AI/ML"
      servicesTitleSuffix="Developers"
      servicesDesc="Our machine learning experts integrate powerful on-device and cloud-based models tailored to your business needs."
      servicesList={servicesList}
      scalableTitleLine1="Powerful & Scalable"
      scalableTitleLine2="Mobile AI & ML"
      scalableTitleLine3="Integration Solutions"
      scalableImage="/assets/images/service/app/mobile-cloud-architecture.png"
      whyChooseTitlePrefix="Why choose"
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for Mobile ML"
      whyChooseDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven intelligent mobile applications designed to accelerate your business growth and automate operations."
      whyItems={whyItems}
      whyRightTitle="Intelligent Apps"
      whyRightDesc1="Investing in custom mobile ML allows you to create a unique, automated experience tailored to your users using on-device models."
      whyRightDesc2="Our apps offer top-tier performance, offline capabilities, and high conversion design."
      techStackTitlePrefix="Mobile ML Tech"
      techStackTitleColored="Stack"
      techStackTitleSuffix="We Use"
      techLogos={[
        "python",
        "tensorflow",
        "pytorch",
        "openai",
        "fastapi",
        "flutter",
        "react-native",
        "postgresql",
        "mongodb",
        "docker",
        "aws",
        "cloudflare",
      ]}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven mobile ML apps designed to accelerate your business growth and automate workflows."
      faqs={faqs}
      bannerTitle="Strategic Mobile Machine Learning Services Designed to Transform Your Business"
    />
  );
}
