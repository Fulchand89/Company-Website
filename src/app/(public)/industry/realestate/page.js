export const metadata = {
  title: "Real Estate Property Management Software",
  description: "Modern solutions for property lists, agent databases, CRM managers, and interactive search portals for real estate agencies.",
  alternates: {
    canonical: "https://guptatechweb.com/industry/realestate",
  },
  openGraph: {
    title: "Real Estate Property Management Software | Gupta Tech Web",
    description: "Modern solutions for property lists, agent databases, CRM managers, and interactive search portals for real estate agencies.",
    url: "https://guptatechweb.com/industry/realestate",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Estate Property Management Software | Gupta Tech Web",
    description: "Modern solutions for property lists, agent databases, CRM managers, and interactive search portals for real estate agencies.",
  },
};

import IndustryDetailPage from "@/components/IndustryDetailPage";

const solutions = [
  {
    img: "/assets/images/industry/icons/realestate-1.svg",
    title: "Property Listing Platform",
    desc: "Showcase and manage property listings with ease.",
  },
  {
    img: "/assets/images/icon/people.png",
    title: "Real Estate CRM System",
    desc: "Manage leads, clients, and property relationships efficiently.",
  },
  {
    img: "/assets/images/icon/search.png",
    title: "Virtual Property Tours",
    desc: "Give buyers immersive virtual property viewing experiences.",
  },
  {
    img: "/assets/images/icon/call.png",
    title: "Online Booking & Scheduling",
    desc: "Simplify property visits with easy online scheduling.",
  },
  {
    img: "/assets/images/icon/file.png",
    title: "Smart Property Management",
    desc: "Manage properties, tenants, and daily operations efficiently.",
  },
  {
    img: "/assets/images/icon/trading-arrow.png",
    title: "AI-Powered Price Estimation",
    desc: "Get accurate property valuations using AI technology.",
  },
  {
    img: "/assets/images/icon/hash.png",
    title: "Mortgage & Loan Calculator",
    desc: "Calculate mortgage payments and loan estimates easily.",
  },
  {
    img: "/assets/images/icon/graph.png",
    title: "Real Estate Analytics Dashboard",
    desc: "Track property performance with powerful analytics.",
  },
  {
    img: "/assets/images/icon/link.png",
    title: "Agent & Broker Portal",
    desc: "Connect agents and brokers through one powerful portal.",
  },
];
const faqs = [
  {
    q: "Can you build a property listing portal with advanced search filters?",
    a: "Yes. We build real estate portals with filters for location, price range, property type, BHK configuration, amenities, and more. Listings support photo galleries, 360° virtual tours, floor plans, and map-based search.",
  },
  {
    q: "Do you develop CRM systems for real estate agents and brokers?",
    a: "Absolutely. We build real estate CRMs that manage leads, track client interactions, automate follow-ups, assign properties, and give agents a complete pipeline view from inquiry to deal closure.",
  },
  {
    q: "Can buyers schedule property visits through your platform?",
    a: "Yes. Our platforms include online visit scheduling with calendar sync, instant agent notifications, reminder SMS/email workflows, and post-visit feedback collection to streamline the buyer journey.",
  },
  {
    q: "Do you offer AI-powered property price estimation?",
    a: "Yes. We build AI valuation models trained on location data, market trends, property attributes, and comparable sales to give buyers, sellers, and agents accurate price estimates in real time.",
  },
  {
    q: "Can your platform handle both residential and commercial property listings?",
    a: "Yes. We build multi-category portals supporting apartments, villas, plots, office spaces, retail units, warehouses, and co-working spaces — each with category-specific listing fields and search options.",
  },
  {
    q: "Do you integrate mortgage and EMI calculators into real estate sites?",
    a: "Yes. We embed interactive mortgage calculators, stamp duty estimators, and EMI planners that update in real time, helping buyers make informed financial decisions directly on your platform.",
  },
];

export default function RealEstatePage() {
  return (
    <IndustryDetailPage
      title="Real Estate"
      breadcrumb="Real Estate"
      description="We design and develop powerful, scalable real estate platforms that simplify property buying, selling, and management. From property listing portals to AI-powered price estimations — we deliver end-to-end real estate technology solutions tailored to your business needs."
      heroImage="/assets/images/industry/realestate-hero.webp"
      solutionTitle="Real Estate"
      solutionDesc="We combine strategy, technology, and innovation to deliver scalable real estate solutions. By leveraging industry-leading platforms and modern development practices."
      solutions={solutions}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven real estate platforms designed to accelerate your business growth and maximize property sales."
      faqs={faqs}
    />
  );
}
