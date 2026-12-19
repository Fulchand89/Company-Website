export const metadata = {
  title: "E-Commerce Digital Solutions",
  description: "Scale your retail business online. Gupta Tech Web builds highly secure, fast, and feature-rich multi-vendor marketplaces and e-commerce software integrations.",
  alternates: {
    canonical: "https://guptatechweb.com/industry/e-commerce",
  },
  openGraph: {
    title: "E-Commerce Digital Solutions | Gupta Tech Web",
    description: "Scale your retail business online. Gupta Tech Web builds highly secure, fast, and feature-rich multi-vendor marketplaces and e-commerce software integrations.",
    url: "https://guptatechweb.com/industry/e-commerce",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Digital Solutions | Gupta Tech Web",
    description: "Scale your retail business online. Gupta Tech Web builds highly secure, fast, and feature-rich multi-vendor marketplaces and e-commerce software integrations.",
  },
};

import IndustryDetailPage from "@/components/IndustryDetailPage";

const solutions = [
  {
    img: "/assets/images/industry/icons/ecommerce-1.svg",
    title: "Custom Online Store",
    desc: "Build fast and scalable online stores for your business.",
  },
  {
    img: "/assets/images/industry/icons/ecommerce-2.svg",
    title: "Multi-Vendor Platform",
    desc: "Manage multiple sellers and products in one platform.",
  },
  {
    img: "/assets/images/industry/icons/ecommerce-3.svg",
    title: "Digital Commerce Solution",
    desc: "Simplify digital commerce with powerful business solutions.",
  },
  {
    img: "/assets/images/industry/icons/ecommerce-4.svg",
    title: "Online Ordering System",
    desc: "Make online ordering simple, fast, and convenient.",
  },
  {
    img: "/assets/images/industry/icons/ecommerce-5.svg",
    title: "Smart Payment Gateway",
    desc: "Enable secure and seamless online payments.",
  },
  {
    img: "/assets/images/industry/icons/ecommerce-6.svg",
    title: "AI-Powered Recommendations",
    desc: "Deliver personalized product recommendations with AI.",
  },
  {
    img: "/assets/images/industry/icons/ecommerce-7.svg",
    title: "Inventory Management",
    desc: "Track products and inventory with ease and accuracy.",
  },
  {
    img: "/assets/images/industry/icons/ecommerce-8.svg",
    title: "Logistics & Delivery Tech",
    desc: "Streamline delivery and logistics operations efficiently.",
  },
  {
    img: "/assets/images/industry/icons/ecommerce-9.svg",
    title: "E-commerce Analytics CRM",
    desc: "Track sales, customers, and business performance easily.",
  },
];
const faqs = [
  {
    q: "What eCommerce platforms do you build on?",
    a: "We build custom eCommerce stores from scratch as well as on leading platforms like Shopify, WooCommerce, Magento, and Next.js-based headless commerce. Our recommendation depends on your catalog size, budget, and scalability needs.",
  },
  {
    q: "Can you build a multi-vendor marketplace?",
    a: "Yes. We design and develop multi-vendor platforms where multiple sellers can register, list products, manage orders, and receive payouts — similar to Amazon or Flipkart, tailored to your business model.",
  },
  {
    q: "Which payment gateways do you integrate?",
    a: "We integrate all major payment gateways including Razorpay, Stripe, PayPal, Paytm, CCAvenue, and more. We also support UPI, EMI options, and COD workflows based on your target market.",
  },
  {
    q: "How do you handle inventory management in an eCommerce project?",
    a: "We build real-time inventory tracking, low-stock alerts, warehouse management, and automated reorder workflows directly into your platform or integrate with existing tools like Unicommerce or Zoho Inventory.",
  },
  {
    q: "Will my eCommerce store be mobile-friendly and fast?",
    a: "Absolutely. All our eCommerce builds are mobile-first, optimized for Core Web Vitals, and load in under 2 seconds — which directly improves SEO rankings and conversion rates.",
  },
  {
    q: "Can you migrate my existing store to a new platform?",
    a: "Yes. We handle full store migrations including product data, customer records, order history, and SEO URL structures, ensuring zero data loss and minimal downtime during the transition.",
  },
];

export default function EcommercePage() {
  return (
    <IndustryDetailPage
      title="E-Commerce Solutions"
      breadcrumb="E-Commerce Solutions"
      description="We design and develop powerful, scalable eCommerce platforms that drive sales, improve customer experience, and grow your business online. From startups to enterprises — we deliver end-to-end digital commerce solutions tailored to your needs."
      heroImage="/assets/images/industry/ecommerce-hero.webp"
      solutionTitle="E-Commerce"
      solutionDesc="We combine strategy, technology, and innovation to deliver scalable eCommerce solutions. By leveraging industry-leading platforms and modern development practices."
      solutions={solutions}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven eCommerce websites designed to accelerate your business growth and maximize online success."
      faqs={faqs}
    />
  );
}
