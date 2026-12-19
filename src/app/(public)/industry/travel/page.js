export const metadata = {
  title: "Travel & Online Booking Engines",
  description: "Streamline reservation workflows. We design custom travel itineraries, flight APIs, and hotel booking applications.",
  alternates: {
    canonical: "https://guptatechweb.com/industry/travel",
  },
  openGraph: {
    title: "Travel & Online Booking Engines | Gupta Tech Web",
    description: "Streamline reservation workflows. We design custom travel itineraries, flight APIs, and hotel booking applications.",
    url: "https://guptatechweb.com/industry/travel",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Travel & Online Booking Engines | Gupta Tech Web",
    description: "Streamline reservation workflows. We design custom travel itineraries, flight APIs, and hotel booking applications.",
  },
};

import IndustryDetailPage from "@/components/IndustryDetailPage";

const solutions = [
  {
    img: "/assets/images/about/vision4.png",
    title: "Travel Booking Platform",
    desc: "Seamless flight, hotel, and tour reservation engines with real-time availability.",
  },
  {
    img: "/assets/images/icon/location.png",
    title: "Hotel Management System",
    desc: "Complete room reservation, check-in, billing, and housekeeping management software.",
  },
  {
    img: "/assets/images/service/ui-ux7.png",
    title: "Flight & Tour Booking App",
    desc: "Intuitive mobile app for hassle-free ticket purchases and instant itinerary management.",
  },
  {
    img: "/assets/images/about/about-card1.png",
    title: "Online Travel Agency (OTA)",
    desc: "Full-scale OTA web portals integrated with GDS platforms like Amadeus and Sabre.",
  },
  {
    img: "/assets/images/icon/people.png",
    title: "Travel CRM & ERP System",
    desc: "Automated customer relations, booking lead tracking, and tour operational workflows.",
  },
  {
    img: "/assets/images/service/ui-ux6.png",
    title: "AI-Powered Travel Recommendations",
    desc: "Smart itinerary creation and personalized destination recommendations for travelers.",
  },
  {
    img: "/assets/images/icon/file.png",
    title: "Tour Package Management",
    desc: "Dynamic pricing, custom itinerary creation, and group booking management tools.",
  },
  {
    img: "/assets/images/service/ui-ux5.png",
    title: "Multi-Currency Payment Gateway",
    desc: "Secure international payment processing with multi-currency dynamic conversions.",
  },
  {
    img: "/assets/images/icon/link.png",
    title: "Travel Analytics Dashboard",
    desc: "Real-time reporting on booking trends, revenue channels, and customer demographics.",
  },
];

const faqs = [
  {
    q: "Can you build a travel booking platform with flight and hotel search?",
    a: "Yes. We develop Online Travel Agency (OTA) platforms with real-time flight, hotel, and activity search powered by GDS integrations (Amadeus, Sabre, Travelport) and hotel APIs like Expedia or Booking.com.",
  },
  {
    q: "Do you build custom tour package management systems?",
    a: "Absolutely. We build tour operator platforms where you can create, price, and sell customized tour packages with itinerary builders, group booking support, guide assignment, and automated customer communication.",
  },
  {
    q: "Can your platform handle multi-currency and international payments?",
    a: "Yes. We implement multi-currency pricing, automatic exchange rate conversion, and international payment gateways including Stripe, PayPal, and local payment methods to serve global travelers seamlessly.",
  },
  {
    q: "How do you manage travel booking cancellations and refunds?",
    a: "We build flexible cancellation policy engines with automated refund workflows, partial refund logic, cancellation fee deductions, and real-time notifications to both customers and service providers.",
  },
  {
    q: "Can you integrate AI-powered travel recommendations into the platform?",
    a: "Yes. We use machine learning to deliver personalized destination recommendations, upsell relevant add-ons, suggest best travel dates based on pricing trends, and improve repeat bookings through behavior-based personalization.",
  },
  {
    q: "Do you build mobile apps for travel platforms?",
    a: "Yes. We build iOS and Android travel apps with offline itinerary access, push notifications for booking updates, mobile check-in support, digital boarding passes, and real-time trip alerts to keep travelers informed.",
  },
];

export default function TravelPage() {
  return (
    <IndustryDetailPage
      title="Travel"
      breadcrumb="Travel"
      description="We design and develop powerful, scalable travel technology solutions that simplify bookings, enhance traveler experiences, and grow your travel business online. From OTA platforms to AI-powered travel recommendations — we deliver end-to-end travel solutions tailored to your needs."
      heroImage="/assets/images/industry/travel-hero.webp"
      solutionTitle="Travel"
      solutionDesc="We combine strategy, technology, and innovation to deliver scalable travel solutions. By leveraging industry-leading platforms and modern development practices."
      solutions={solutions}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven travel platforms designed to accelerate your business growth and maximize traveler satisfaction."
      faqs={faqs}
    />
  );
}
