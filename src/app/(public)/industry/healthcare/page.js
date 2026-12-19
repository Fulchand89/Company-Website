export const metadata = {
  title: "Healthcare IT & Telemedicine Solutions",
  description: "Empower patient care and compliance. Gupta Tech Web develops HL7/HIPAA compliant hospital portals, electronic medical records, and telemedicine apps.",
  alternates: {
    canonical: "https://guptatechweb.com/industry/healthcare",
  },
  openGraph: {
    title: "Healthcare IT & Telemedicine Solutions | Gupta Tech Web",
    description: "Empower patient care and compliance. Gupta Tech Web develops HL7/HIPAA compliant hospital portals, electronic medical records, and telemedicine apps.",
    url: "https://guptatechweb.com/industry/healthcare",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Healthcare IT & Telemedicine Solutions | Gupta Tech Web",
    description: "Empower patient care and compliance. Gupta Tech Web develops HL7/HIPAA compliant hospital portals, electronic medical records, and telemedicine apps.",
  },
};

import IndustryDetailPage from "@/components/IndustryDetailPage";

const solutions = [
  {
    img: "/assets/images/industry/icons/healthcare-1.svg",
    title: "Hospital Management System",
    desc: "Manage hospital operations with ease and efficiency.",
  },
  {
    img: "/assets/images/industry/icons/healthcare-2.svg",
    title: "Telemedicine Platform",
    desc: "Connect patients with doctors through digital consultations.",
  },
  {
    img: "/assets/images/industry/icons/healthcare-3.svg",
    title: "Digital Health Records (EHR)",
    desc: "Securely manage and access digital patient health records.",
  },
  {
    img: "/assets/images/industry/icons/healthcare-4.svg",
    title: "Online Appointment Booking",
    desc: "Simplify doctor appointments with easy online booking.",
  },
  {
    img: "/assets/images/industry/icons/healthcare-5.svg",
    title: "Pharmacy Management System",
    desc: "Streamline pharmacy inventory, orders, and operations.",
  },
  {
    img: "/assets/images/industry/icons/healthcare-6.svg",
    title: "AI-Powered Diagnostics",
    desc: "Use AI technology for faster and smarter diagnostics.",
  },
  {
    img: "/assets/images/industry/icons/healthcare-7.svg",
    title: "Patient Monitoring & IoT",
    desc: "Monitor patient health with connected IoT solutions.",
  },
  {
    img: "/assets/images/industry/icons/healthcare-8.svg",
    title: "Healthcare Analytics Dashboard",
    desc: "Track healthcare data with powerful analytics dashboards.",
  },
  {
    img: "/assets/images/industry/icons/healthcare-9.svg",
    title: "Medical Billing & Claims",
    desc: "Simplify medical billing and insurance claim management.",
  },
];
const faqs = [
  {
    q: "Are your healthcare platforms HIPAA and HL7 compliant?",
    a: "Yes. Every healthcare solution we build follows HIPAA, HL7, and FHIR compliance standards. We implement end-to-end encryption, role-based access control, audit trails, and secure data storage to protect patient information.",
  },
  {
    q: "Can you build a telemedicine platform with video consultations?",
    a: "Absolutely. We develop full-featured telemedicine platforms with HD video calls, online appointment scheduling, e-prescriptions, digital health records, and secure patient-doctor messaging.",
  },
  {
    q: "What is an EHR system and can you build one for our hospital?",
    a: "An Electronic Health Record (EHR) system digitizes patient medical histories, diagnoses, medications, lab results, and treatment plans. We build custom EHR systems tailored to hospitals, clinics, and multi-specialty practices.",
  },
  {
    q: "Can you integrate your system with existing hospital management software?",
    a: "Yes. We integrate with existing HMS, lab information systems, pharmacy management tools, and third-party medical device APIs using HL7/FHIR standards to ensure seamless data exchange across all systems.",
  },
  {
    q: "Do you build patient-facing mobile apps for healthcare?",
    a: "Yes. We build iOS and Android patient apps for appointment booking, teleconsultation, medication reminders, health tracking, lab report access, and real-time notifications — all with strong data security.",
  },
  {
    q: "How do you handle data security for sensitive patient records?",
    a: "We implement AES-256 encryption, two-factor authentication, role-based permissions, and regular security audits. All data is stored on HIPAA-compliant cloud infrastructure with automated backups and disaster recovery.",
  },
];

export default function HealthcarePage() {
  return (
    <IndustryDetailPage
      title="Healthcare"
      breadcrumb="Healthcare"
      description="We design and develop secure, scalable, and HIPAA-compliant healthcare solutions that transform patient care, streamline hospital operations, and digitize medical services. From telemedicine platforms to AI diagnostics — we deliver end-to-end healthcare technology tailored to your needs."
      heroImage="/assets/images/industry/healthcare-hero.webp"
      solutionTitle="Healthcare"
      solutionDesc="We combine strategy, technology, and innovation to deliver scalable healthcare solutions. By leveraging industry-leading platforms and modern development practices."
      solutions={solutions}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven healthcare platforms designed to accelerate your business growth and maximize patient satisfaction."
      faqs={faqs}
    />
  );
}
