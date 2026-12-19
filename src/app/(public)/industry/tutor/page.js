export const metadata = {
  title: "EdTech & Online Tutor Platforms",
  description: "Empower learning globally. Custom learning management systems (LMS), virtual classrooms, online tutor matchers, and quiz software.",
  alternates: {
    canonical: "https://guptatechweb.com/industry/tutor",
  },
  openGraph: {
    title: "EdTech & Online Tutor Platforms | Gupta Tech Web",
    description: "Empower learning globally. Custom learning management systems (LMS), virtual classrooms, online tutor matchers, and quiz software.",
    url: "https://guptatechweb.com/industry/tutor",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EdTech & Online Tutor Platforms | Gupta Tech Web",
    description: "Empower learning globally. Custom learning management systems (LMS), virtual classrooms, online tutor matchers, and quiz software.",
  },
};

import IndustryDetailPage from "@/components/IndustryDetailPage";

const solutions = [
  {
    img: "/assets/images/about/vision1.png",
    title: "E-Learning Platform",
    desc: "Create engaging digital learning experiences for students.",
  },
  {
    img: "/assets/images/icon/call.png",
    title: "Online Tutoring System",
    desc: "Connect students with tutors for convenient online learning.",
  },
  {
    img: "/assets/images/icon/search.png",
    title: "Learning Management System (LMS)",
    desc: "Manage courses, students, and learning activities easily.",
  },
  {
    img: "/assets/images/icon/people.png",
    title: "Live Class & Webinar Platform",
    desc: "Deliver interactive live classes and online webinars.",
  },
  {
    img: "/assets/images/service/ui-ux7.png",
    title: "Student Management System",
    desc: "Manage student records, activities, and academic progress.",
  },
  {
    img: "/assets/images/icon/file.png",
    title: "AI-Powered Personalized Learning",
    desc: "Deliver personalized learning experiences using AI.",
  },
  {
    img: "/assets/images/service/ui-ux6.png",
    title: "Course & Content Management",
    desc: "Create, organize, and manage educational content easily.",
  },
  {
    img: "/assets/images/icon/graph.png",
    title: "Exam & Assessment Platform",
    desc: "Create and manage online exams and student assessments.",
  },
  {
    img: "/assets/images/about/vision2.png",
    title: "Tutor Marketplace & Portal",
    desc: "Connect students and tutors through one easy platform.",
  },
];
const faqs = [
  {
    q: "What features should a good e-learning platform have?",
    a: "A strong e-learning platform needs course creation tools, video streaming, live classes, quizzes and assessments, student progress tracking, certificates, discussion forums, and a mobile-friendly experience. We build all of these into your custom LMS.",
  },
  {
    q: "Can you build a platform that connects students with tutors?",
    a: "Yes. We build tutor marketplace platforms where students can search, filter, and book sessions with tutors based on subject, rating, and availability — with integrated video calls, scheduling, and payment processing.",
  },
  {
    q: "Do you support live classes and webinars in your LMS?",
    a: "Absolutely. We integrate live video sessions using WebRTC, Zoom, or Agora APIs, complete with screen sharing, whiteboard tools, breakout rooms, session recording, and attendance tracking.",
  },
  {
    q: "Can students take exams and receive certificates on your platform?",
    a: "Yes. We build full assessment modules including MCQs, subjective tests, time-bound exams, auto-grading, and AI-based proctoring. Upon completion, students receive verifiable digital certificates.",
  },
  {
    q: "Can the platform support multiple languages and currencies?",
    a: "Yes. We build multi-language and multi-currency support into every global EdTech platform, allowing you to serve students across different countries and regions seamlessly.",
  },
  {
    q: "How do tutors get paid on your platform?",
    a: "We integrate automated payout systems so tutors receive their earnings via bank transfer, UPI, PayPal, or Stripe based on completed sessions, course sales, or subscription revenue splits configured by the admin.",
  },
];

export default function TutorPage() {
  return (
    <IndustryDetailPage
      title="Tutors"
      breadcrumb="Tutors"
      description="We design and develop powerful, scalable e-learning and tutoring platforms that connect students with educators, deliver engaging content, and transform the way people learn. From LMS to AI-powered personalized learning — we deliver end-to-end education technology tailored to your vision."
      heroImage="/assets/images/industry/tutor-hero.webp"
      solutionTitle="Tutors"
      solutionDesc="We combine strategy, technology, and innovation to deliver scalable education solutions. By leveraging industry-leading platforms and modern development practices."
      solutions={solutions}
      faqDesc="Gupta Tech Web specializes in building secure, scalable, and performance-driven tutoring platforms designed to accelerate your business growth and maximize student engagement."
      faqs={faqs}
    />
  );
}
