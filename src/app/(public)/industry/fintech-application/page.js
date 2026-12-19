export const metadata = {
  title: "Fintech Application Development",
  description: "Deploy secure and resilient financial technologies. We engineer custom banking systems, digital wallets, and unified payment gateways.",
  alternates: {
    canonical: "https://guptatechweb.com/industry/fintech-application",
  },
  openGraph: {
    title: "Fintech Application Development | Gupta Tech Web",
    description: "Deploy secure and resilient financial technologies. We engineer custom banking systems, digital wallets, and unified payment gateways.",
    url: "https://guptatechweb.com/industry/fintech-application",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fintech Application Development | Gupta Tech Web",
    description: "Deploy secure and resilient financial technologies. We engineer custom banking systems, digital wallets, and unified payment gateways.",
  },
};

import IndustryDetailPage from "@/components/IndustryDetailPage";

const solutions = [
  {
    img: "/assets/images/industry/icons/fintech-1.svg",
    title: "Digital Banking Solutions",
    desc: "Secure and scalable solutions for modern digital banking.",
  },
  {
    img: "/assets/images/industry/icons/fintech-2.svg",
    title: "Payment Gateway Integration",
    desc: "Enable secure and seamless digital payments.",
  },
  {
    img: "/assets/images/industry/icons/fintech-3.svg",
    title: "Fintech Platform Development",
    desc: "Build powerful and scalable fintech platforms.",
  },
  {
    img: "/assets/images/industry/icons/fintech-4.svg",
    title: "Online Lending System",
    desc: "Simplify digital lending and loan management.",
  },
  {
    img: "/assets/images/industry/icons/fintech-5.svg",
    title: "Smart Wallet Technology",
    desc: "Create secure and convenient digital wallet solutions.",
  },
  {
    img: "/assets/images/industry/icons/fintech-6.svg",
    title: "AI-Powered Risk Analysis",
    desc: "Use AI to identify and manage financial risks.",
  },
  {
    img: "/assets/images/industry/icons/fintech-7.svg",
    title: "Blockchain & Crypto Solutions",
    desc: "Build secure and transparent blockchain solutions.",
  },
  {
    img: "/assets/images/industry/icons/fintech-8.svg",
    title: "Investment & Trading Platform",
    desc: "Powerful platforms for smarter investment and trading.",
  },
  {
    img: "/assets/images/industry/icons/fintech-9.svg",
    title: "Regulatory Compliance (RegTech)",
    desc: "Simplify compliance and regulatory processes.",
  },
];
const faqs = [
  {
    q: "What security standards do you follow for fintech applications?",
    a: "We follow PCI-DSS, ISO 27001, and RBI compliance guidelines. Our fintech apps use end-to-end encryption, multi-factor authentication, fraud detection algorithms, and secure API gateways to protect every financial transaction.",
  },
  {
    q: "Can you build a digital wallet or UPI-based payment app?",
    a: "Yes. We build custom digital wallets with UPI integration, bank account linking, QR code payments, transaction history, and real-time balance updates — fully compliant with NPCI and RBI guidelines.",
  },
  {
    q: "Do you develop lending or BNPL (Buy Now Pay Later) platforms?",
    a: "Absolutely. We build online lending platforms with credit scoring engines, loan origination workflows, EMI calculators, repayment tracking, and NBFC-compliant documentation management.",
  },
  {
    q: "Can you integrate blockchain technology into a fintech solution?",
    a: "Yes. We implement blockchain for smart contracts, decentralized finance (DeFi) features, tokenization, and tamper-proof transaction ledgers — ideal for crypto exchanges, asset management, and cross-border payments.",
  },
  {
    q: "How do you handle real-time transaction processing at scale?",
    a: "We architect fintech backends with event-driven microservices, message queues (Kafka/RabbitMQ), and distributed databases that process thousands of transactions per second with sub-millisecond latency.",
  },
  {
    q: "Can your platform support KYC and AML compliance workflows?",
    a: "Yes. We integrate automated KYC verification with Aadhaar, PAN, passport, and video KYC providers, along with AML screening against OFAC and RBI watchlists to keep your platform compliant.",
  },
];

export default function FintechApplicationPage() {
  return (
    <IndustryDetailPage
      title="Fintech Applications"
      breadcrumb="Fintech Applications"
      description="We design and develop powerful, secure, and scalable fintech applications that transform the way businesses manage money, payments, and financial services. From digital banking to investment platforms — we deliver end-to-end fintech solutions tailored to your needs."
      heroImage="/assets/images/industry/fintech-hero.webp"
      solutionTitle="Fintech Applications"
      solutionDesc="We combine strategy, technology, and innovation to deliver scalable fintech solutions. By leveraging industry-leading platforms and modern development practices."
      solutions={solutions}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven fintech applications designed to accelerate your business growth and maximize digital financial success."
      faqs={faqs}
    />
  );
}
