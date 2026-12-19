export const metadata = {
  title: "Supply Chain & Logistics Software",
  description: "Gain absolute supply visibility. Gupta Tech Web builds track-and-trace logistics, automated warehouse controllers, and fleet managers.",
  alternates: {
    canonical: "https://guptatechweb.com/industry/supply-chain",
  },
  openGraph: {
    title: "Supply Chain & Logistics Software | Gupta Tech Web",
    description: "Gain absolute supply visibility. Gupta Tech Web builds track-and-trace logistics, automated warehouse controllers, and fleet managers.",
    url: "https://guptatechweb.com/industry/supply-chain",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Supply Chain & Logistics Software | Gupta Tech Web",
    description: "Gain absolute supply visibility. Gupta Tech Web builds track-and-trace logistics, automated warehouse controllers, and fleet managers.",
  },
};

import IndustryDetailPage from "@/components/IndustryDetailPage";

const solutions = [
  {
    img: "/assets/images/icon/graph.png",
    title: "Supply Chain Management System",
    desc: "Manage supply chain operations with greater efficiency.",
  },
  {
    img: "/assets/images/about/vision2.png",
    title: "Warehouse Management System",
    desc: "Optimize warehouse operations, stock, and order handling.",
  },
  {
    img: "/assets/images/icon/trading-arrow.png",
    title: "Logistics & Fleet Tracking",
    desc: "Track vehicles, deliveries, and logistics in real time.",
  },
  {
    img: "/assets/images/service/ui-ux5.png",
    title: "Inventory Optimization",
    desc: "Maintain optimal stock levels and reduce inventory costs.",
  },
  {
    img: "/assets/images/icon/people.png",
    title: "Procurement Management",
    desc: "Streamline purchasing and supplier management processes.",
  },
  {
    img: "/assets/images/about/vision1.png",
    title: "AI-Powered Demand Forecasting",
    desc: "Predict demand accurately with AI-powered insights.",
  },
  {
    img: "/assets/images/icon/link.png",
    title: "Vendor & Supplier Portal",
    desc: "Connect and manage vendors through one platform.",
  },
  {
    img: "/assets/images/icon/file.png",
    title: "Order Management System",
    desc: "Manage orders from placement to final delivery.",
  },
  {
    img: "/assets/images/icon/hash.png",
    title: "Supply Chain Analytics Dashboard",
    desc: "Monitor supply chain performance with real-time analytics.",
  },
];
const faqs = [
  {
    q: "Can you build a real-time shipment tracking system?",
    a: "Yes. We develop end-to-end shipment tracking platforms with GPS integration, live map views, delivery milestone notifications, proof-of-delivery capture, and automated customer status updates via SMS and email.",
  },
  {
    q: "Do you build warehouse management systems (WMS)?",
    a: "Absolutely. We build custom WMS solutions with bin/rack management, inbound/outbound workflows, barcode and RFID scanning, pick-pack-ship optimization, and real-time inventory visibility across multiple warehouse locations.",
  },
  {
    q: "Can your platform integrate with existing ERP systems like SAP or Oracle?",
    a: "Yes. We build middleware and API connectors to integrate supply chain platforms with SAP, Oracle, Microsoft Dynamics, and custom ERP systems, enabling seamless data flow across procurement, production, and distribution.",
  },
  {
    q: "Do you offer AI-powered demand forecasting features?",
    a: "Yes. We implement machine learning models that analyze historical sales data, seasonal patterns, and external market signals to generate accurate demand forecasts, reducing overstock and stockout situations.",
  },
  {
    q: "Can you build a vendor and supplier management portal?",
    a: "Yes. We build supplier portals with RFQ management, purchase order workflows, invoice processing, performance scorecards, and compliance document management — giving you full visibility into your supplier network.",
  },
  {
    q: "How do you handle supply chain data security and access control?",
    a: "We implement role-based access control, encrypted data transmission, secure API authentication, and audit logs across all supply chain modules to protect sensitive procurement and logistics data from unauthorized access.",
  },
];

export default function SupplyChainPage() {
  return (
    <IndustryDetailPage
      title="Supply Chain"
      breadcrumb="Supply Chain"
      description="We design and develop robust, scalable supply chain management solutions that optimize logistics, reduce costs, and improve operational efficiency. From warehouse management to AI-powered demand forecasting — we deliver end-to-end supply chain technology tailored to your business."
      heroImage="/assets/images/industry/supply-chain-hero.webp"
      solutionTitle="Supply Chain"
      solutionDesc="We combine strategy, technology, and innovation to deliver scalable supply chain solutions. By leveraging industry-leading platforms and modern development practices."
      solutions={solutions}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven supply chain platforms designed to accelerate your business growth and maximize operational efficiency."
      faqs={faqs}
    />
  );
}
