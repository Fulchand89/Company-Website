export const metadata = {
  title: "Restaurant & Food Delivery App Development",
  description: "Drive online ordering and dining experiences. We engineer smart restaurant menus, POS integrations, and custom home delivery platforms.",
  alternates: {
    canonical: "https://guptatechweb.com/industry/restaurant",
  },
  openGraph: {
    title: "Restaurant & Food Delivery App Development | Gupta Tech Web",
    description: "Drive online ordering and dining experiences. We engineer smart restaurant menus, POS integrations, and custom home delivery platforms.",
    url: "https://guptatechweb.com/industry/restaurant",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Restaurant & Food Delivery App Development | Gupta Tech Web",
    description: "Drive online ordering and dining experiences. We engineer smart restaurant menus, POS integrations, and custom home delivery platforms.",
  },
};

import IndustryDetailPage from "@/components/IndustryDetailPage";

const solutions = [
  {
    img: "/assets/images/industry/restaurant1.png",
    title: "Restaurants",
    desc: "Smart solutions for efficient restaurant operations and growth.",
  },
  {
    img: "/assets/images/industry/restaurant2.png",
    title: "Restaurants Technology",
    desc: "Modern technology to simplify restaurant operations.",
  },
  {
    img: "/assets/images/industry/restaurant3.png",
    title: "Digital Restaurant Solution",
    desc: "Digital tools to improve restaurant efficiency and service.",
  },
  {
    img: "/assets/images/industry/restaurant4.png",
    title: "Online Ordering System",
    desc: "Easy online ordering solutions to grow restaurant sales.",
  },
  {
    img: "/assets/images/industry/restaurant5.png",
    title: "Smart POS",
    desc: "Smart POS solutions for faster billing and order management.",
  },
  {
    img: "/assets/images/industry/restaurant6.png",
    title: "AI in Restaurants",
    desc: "AI solutions to automate tasks and improve efficiency.",
  },
  {
    img: "/assets/images/industry/restaurant7.png",
    title: "Tech in Restaurants",
    desc: "Innovative technology for smarter restaurant management.",
  },
  {
    img: "/assets/images/industry/restaurant8.png",
    title: "Cloud Kitchen Technology",
    desc: "Smart technology for efficient cloud kitchen operations.",
  },
  {
    img: "/assets/images/icon/location.png",
    title: "Restaurant Management",
    desc: "Complete solutions for smooth restaurant management.",
  },
];
const faqs = [
  {
    q: "Can you build an online ordering system for my restaurant?",
    a: "Yes. We build custom online ordering systems with menu management, real-time order tracking, kitchen display integration, and support for delivery, pickup, and dine-in orders — all under your own brand.",
  },
  {
    q: "Do you integrate with food delivery platforms like Swiggy or Zomato?",
    a: "We can build your own branded delivery platform or integrate third-party APIs to sync orders from aggregators like Swiggy, Zomato, and Uber Eats into your central management system.",
  },
  {
    q: "What is a cloud kitchen platform and can you build one?",
    a: "A cloud kitchen (ghost kitchen) operates delivery-only without a dine-in space. We build dedicated cloud kitchen platforms with multi-brand order management, delivery partner integration, and revenue dashboards.",
  },
  {
    q: "Can you build a table reservation system for my restaurant?",
    a: "Absolutely. We build real-time table reservation systems with seat availability views, auto-confirmation emails/SMS, waitlist management, and CRM integration to track guest preferences.",
  },
  {
    q: "Does your restaurant POS system work offline?",
    a: "Yes. Our POS solutions support offline mode so your billing and order processing continues uninterrupted even during internet outages — data syncs automatically when connectivity is restored.",
  },
  {
    q: "Can your system handle multiple restaurant branches?",
    a: "Yes. We build centralized management dashboards that let you monitor orders, inventory, staff, and sales analytics across multiple branches from a single admin panel.",
  },
];

export default function RestaurantPage() {
  return (
    <IndustryDetailPage
      title="Food & Restaurant"
      breadcrumb="Food & Restaurant"
      description="We design and develop powerful digital solutions for restaurants, food delivery platforms, and cloud kitchens. From online ordering systems to smart POS and AI-powered menu recommendations — we deliver end-to-end restaurant technology tailored to your business."
      heroImage="/assets/images/industry/restaurant-hero.webp"
      solutionTitle="Restaurant"
      solutionDesc="We combine strategy, technology, and innovation to deliver scalable restaurant solutions. By leveraging industry-leading platforms and modern development practices."
      solutions={solutions}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven restaurant platforms designed to accelerate your business growth and maximize customer satisfaction."
      faqs={faqs}
    />
  );
}
