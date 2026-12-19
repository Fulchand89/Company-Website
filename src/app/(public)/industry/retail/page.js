export const metadata = {
  title: "Retail Software & POS System Engineering",
  description: "Accelerate retail efficiency. Custom point-of-sale integrations, inventory management systems, and cross-channel supply portals.",
  alternates: {
    canonical: "https://guptatechweb.com/industry/retail",
  },
  openGraph: {
    title: "Retail Software & POS System Engineering | Gupta Tech Web",
    description: "Accelerate retail efficiency. Custom point-of-sale integrations, inventory management systems, and cross-channel supply portals.",
    url: "https://guptatechweb.com/industry/retail",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Retail Software & POS System Engineering | Gupta Tech Web",
    description: "Accelerate retail efficiency. Custom point-of-sale integrations, inventory management systems, and cross-channel supply portals.",
  },
};

import IndustryDetailPage from "@/components/IndustryDetailPage";

const solutions = [
  {
    img: "/assets/images/icon/trading-arrow.png",
    title: "Retail Management System",
    desc: "Manage retail operations, sales, and products efficiently.",
  },
  {
    img: "/assets/images/icon/file.png",
    title: "Point of Sale (POS) Software",
    desc: "Simplify billing, payments, and daily sales operations.",
  },
  {
    img: "/assets/images/icon/link.png",
    title: "Omnichannel Retail Platform",
    desc: "Connect online and offline retail channels seamlessly.",
  },
  {
    img: "/assets/images/service/ui-ux5.png",
    title: "Inventory & Stock Management",
    desc: "Track inventory and stock levels with ease.",
  },
  {
    img: "/assets/images/icon/people.png",
    title: "Customer Loyalty Program",
    desc: "Build customer loyalty with personalized rewards.",
  },
  {
    img: "/assets/images/icon/graph.png",
    title: "AI-Powered Sales Analytics",
    desc: "Analyze sales data and discover valuable business insights.",
  },
  {
    img: "/assets/images/about/vision4.png",
    title: "Supply Chain Integration",
    desc: "Streamline supply chain processes and inventory flow.",
  },
  {
    img: "/assets/images/about/about-card1.png",
    title: "Mobile Commerce App",
    desc: "Deliver convenient shopping experiences through mobile apps.",
  },
  {
    img: "/assets/images/icon/location.png",
    title: "Store Operations Dashboard",
    desc: "Monitor store performance and operations in one place.",
  },
];
const faqs = [
  {
    q: "Can you build a custom POS system for our retail stores?",
    a: "Yes. We develop cloud-based and on-premise POS systems with barcode scanning, multi-payment support, bill printing, daily sales reports, staff management, and offline mode for uninterrupted billing.",
  },
  {
    q: "How do you handle inventory management across multiple store locations?",
    a: "We build centralized inventory systems with real-time stock tracking, low-stock alerts, inter-branch transfers, automated purchase orders, and a single dashboard view across all your retail locations.",
  },
  {
    q: "Can you build an omnichannel retail platform connecting online and offline sales?",
    a: "Absolutely. We build unified commerce platforms that sync your in-store POS, eCommerce website, and mobile app — giving customers a consistent experience whether they shop online, in-store, or click-and-collect.",
  },
  {
    q: "Do you build customer loyalty and rewards programs?",
    a: "Yes. We design and develop loyalty programs with points accumulation, tiered rewards, referral bonuses, birthday offers, and personalized discount coupons — all manageable from a single admin panel.",
  },
  {
    q: "Can your retail platform generate sales and performance reports?",
    a: "Yes. We build analytics dashboards with real-time sales reports, best-selling product analysis, staff performance tracking, revenue trends, and customer purchase behavior insights to drive data-driven decisions.",
  },
  {
    q: "Do you integrate with ERP and accounting software for retail businesses?",
    a: "Yes. We integrate retail platforms with popular ERP systems like SAP, Tally, and Zoho Books, ensuring seamless financial reconciliation, GST compliance, and automated accounting workflows.",
  },
];

export default function RetailPage() {
  return (
    <IndustryDetailPage
      title="Retails"
      breadcrumb="Retails"
      description="We design and develop powerful retail technology solutions that streamline store operations, boost sales, and enhance the customer shopping experience. From POS systems to omnichannel platforms — we deliver end-to-end retail solutions tailored to your business."
      heroImage="/assets/images/industry/retail-hero.webp"
      solutionTitle="Retail"
      solutionDesc="We combine strategy, technology, and innovation to deliver scalable retail solutions. By leveraging industry-leading platforms and modern development practices."
      solutions={solutions}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven retail platforms designed to accelerate your business growth and maximize customer satisfaction."
      faqs={faqs}
    />
  );
}
