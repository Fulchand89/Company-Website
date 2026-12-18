"use client";

import { imageBackground } from "@/lib/image-url";
import Image from "@/components/SiteImage";
import Link from "next/link";
import { useState } from "react";

/* ─────────────────────────────────────────────
   Process Steps (How We Work)
───────────────────────────────────────────── */
const steps = [
  {
    num: "01",
    title: "Discovery & Architecture",
    bullets: ["Requirement Analysis", "Tech Stack Selection", "System Architecture"],
  },
  {
    num: "02",
    title: "UI/UX & Prototyping",
    bullets: ["Wireframing", "Mobile UI Design", "Interactive Prototypes"],
  },
  {
    num: "03",
    title: "Frontend & Backend Dev",
    bullets: ["Native & Cross-Platform", "API Integration", "Database Setup"],
  },
  {
    num: "04",
    title: "Testing & App Store Launch",
    bullets: ["QA & Security Testing", "Play Store Deployment", "App Store Deployment"],
  },
];

/* ─────────────────────────────────────────────
   Key Features / Benefits
───────────────────────────────────────────── */
const features = [
  "Native iOS (Swift) & Android (Kotlin) development for peak performance.",
  "Cross-Platform solutions using React Native & Flutter to minimize time-to-market.",
  "Secure, enterprise-grade architecture with robust API backends.",
  "Intuitive UI/UX designed specifically for mobile gesture interactions.",
];

/* ─────────────────────────────────────────────
   Services Grid (8 Pill Cards)
───────────────────────────────────────────── */
const servicesList = [
  {
    title: "Flutter App Development",
    desc: "Single-codebase iOS, Android & web apps built with Dart widgets.",
    href: "/service/app/flutter",
  },
  {
    title: "Android App Development",
    desc: "Native Kotlin & Jetpack Compose apps for Play Store scale.",
    href: "/service/app/android",
  },
  {
    title: "iOS App Development",
    desc: "High-speed Swift & SwiftUI apps crafted for iPhone and iPad.",
    href: "/service/app/ios",
  },
  {
    title: "React Native Mobile Apps",
    desc: "Cross-platform mobile apps powered by shared TypeScript.",
    href: "/service/app/react-native",
  },
  {
    title: "Mobile Machine Learning",
    desc: "On-device CoreML & TensorFlow Lite intelligence and vision.",
    href: "/service/app/machine-learning",
  },
  {
    title: "Java Mobile & Backends",
    desc: "Enterprise Spring Boot APIs and resilient Android systems.",
    href: "/service/app/java",
  },
  {
    title: "Mobile UI/UX Design",
    desc: "Apple HIG & Material Design wireframes and interactive Figma flows.",
    href: "/service/ui-ux/application-design",
  },
  {
    title: "App Maintenance & Scaling",
    desc: "OS upgrades, crash monitoring, CI/CD & post-launch SLA care.",
    href: "/contact",
  },
];

/* ─────────────────────────────────────────────
   Why Choose Us Left Items
───────────────────────────────────────────── */
const whyItems = [
  {
    title: "High Performance Apps",
    desc: "We build native and cross-platform mobile apps optimized for lightning speed, fluid animations, and smooth touch interactions.",
  },
  {
    title: "Robust Security",
    desc: "Every mobile app incorporates strict data encryption, secure authentication, and enterprise-grade security protocols.",
  },
  {
    title: "Seamless Integration",
    desc: "Effortlessly connect your mobile application with payment gateways, CRM systems, cloud databases, and third-party APIs.",
  },
];

/* ─────────────────────────────────────────────
   Tech Stack Grid Icons (18 icons)
───────────────────────────────────────────── */
const techLogos = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

/* ─────────────────────────────────────────────
   FAQs
───────────────────────────────────────────── */
const faqs = [
  {
    q: "Should I build a native app or a cross-platform app for my business?",
    a: "Native apps (Swift for iOS, Kotlin for Android) deliver the best performance and platform-specific features. Cross-platform frameworks like Flutter and React Native offer faster development and lower cost with near-native performance. We recommend the right approach based on your budget, timeline, and feature requirements.",
  },
  {
    q: "How long does mobile app development typically take?",
    a: "A basic mobile app with standard features takes 8–12 weeks. Apps with complex features like real-time chat, payments, or AI integration typically take 14–24 weeks. We share a detailed project roadmap after the requirements discovery phase.",
  },
  {
    q: "Do you handle app submission to the Google Play Store and Apple App Store?",
    a: "Yes. We manage the complete app store submission process including metadata optimization, screenshot preparation, compliance with Google Play and Apple App Store guidelines, and resolution of any review rejections.",
  },
  {
    q: "Can you integrate payment gateways into a mobile app?",
    a: "Absolutely. We integrate Razorpay, Stripe, PayPal, Paytm, UPI, and in-app purchase APIs for both Android and iOS, with secure tokenization and PCI-DSS compliant transaction handling.",
  },
  {
    q: "How do you ensure the security of a mobile application?",
    a: "We implement certificate pinning, biometric authentication, JWT token management, encrypted local storage, and regular penetration testing to protect your app and its users against common mobile security threats.",
  },
  {
    q: "What happens after the app is launched — do you provide ongoing support?",
    a: "Yes. We offer post-launch support plans covering bug fixes, OS compatibility updates, performance monitoring, feature enhancements, crash analytics review, and app store rating management.",
  },
];

/* ─────────────────────────────────────────────
   FAQ Accordion Item
───────────────────────────────────────────── */
function FaqItem({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mb-3 rounded-2xl overflow-hidden bg-gray-50 border border-gray-200/80 hover:border-gray-300 transition-all shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-100/70 transition"
      >
        <span>{faq.q}</span>
        <span className="ml-4 flex-shrink-0 w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center transition-transform duration-300">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`w-4 h-4 text-gray-700 transition-transform duration-300 ${open ? "-rotate-180" : "rotate-0"}`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5 pt-2 text-gray-600 leading-7 text-sm border-t border-gray-100 bg-white">
          {faq.a}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page Component
───────────────────────────────────────────── */
export default function MobileAppDevelopmentPage() {
  return (
    <>
      {/* ══════════════ 1. HERO SECTION ══════════════ */}
      <section
        className="relative min-h-[550px] bg-cover bg-center bg-no-repeat text-white pt-32 pb-16 lg:pt-36 lg:pb-20 px-6 lg:px-10"
        style={{ backgroundImage: imageBackground("/assets/images/about/aboutbg.webp") }}
      >
        <div className="absolute inset-0 bg-black/80" />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Hero Text */}
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
                Mobile App <span className="text-[#b30d29]">Development</span> Services in India
              </h1>
              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed mb-5">
                Android and iOS are the world&apos;s most widely used mobile platforms, and your business cannot afford to miss their massive user base. Gupta Tech Web provides top-tier mobile app development services, helping businesses build applications that are both interactive and user-friendly.
              </p>
              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
                Our team of experts makes the development of Mobile app seamless, delivering solutions that are secure, scalable, and designed to perform across devices. Whether you are looking for e-commerce apps, productivity tools, or enterprise solutions, our developers are ready to deliver.

              </p>
            </div>

            {/* Right Hero Image */}
            <div className="flex justify-center">
              <Image
                src="/assets/images/service/app/mobile-showcase-hero.png"
                alt="Mobile App Development in India"
                width={600}
                height={375}
                className="w-full max-w-xl h-auto object-contain rounded-2xl border border-white/10 shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 2. WHAT IS A MOBILE APP ══════════════ */}
      <section className="bg-white py-16 lg:py-20 px-6 lg:px-10 text-black">
        <div className="max-w-7xl mx-auto w-full">
          {/* Top Row: App Development Image & Description */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="flex justify-center">
              <Image
                src="/assets/images/service/uiux-app-showcase.png"
                alt="Custom Mobile Application Interfaces"
                width={600}
                height={375}
                className="w-full h-auto rounded-2xl object-cover border border-gray-200/80 shadow-md"
              />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#111827] mb-6 leading-tight">
                What is a <span className="text-[#b30d29]">Mobile Application</span> , Why You Should Create It &amp; Key Features/Benefits
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-4">
                A mobile application is a powerful software designed specifically for smartphones and tablets. It allows businesses to interact directly with their customers, offering personalized experiences, push notifications, and offline capabilities.
              </p>
              <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed">
                Creating a custom mobile app dramatically increases customer loyalty, streamlines internal operations, and provides a direct marketing channel to your most engaged users right in the palm of their hands.
              </p>
            </div>
          </div>

          {/* Bottom Row: Key Features Bullet Points & Circle Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-[#111827] mb-6">
                Key Features/Benefits
              </h3>
              <ul className="space-y-4 text-gray-600 text-xs sm:text-sm leading-relaxed">
                {features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#b30d29] font-bold text-base">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <Image
                src="/assets/images/mobile-app/mobile3.png"
                alt="Important Features for Mobile App"
                width={500}
                height={400}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 3. HOW WE WORK ══════════════ */}
      <section className="py-16 lg:py-20 px-6 lg:px-10 bg-black text-white">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              How We <span className="text-[#b30d29]">Work</span>
            </h2>
            <p className="text-gray-400 mt-3 max-w-3xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed">
              We combine strategy, technology, and innovation to deliver scalable mobile application solutions. By leveraging modern frameworks and native best practices, we ensure high speed, iron-clad security, and a seamless app experience.
            </p>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div
                key={i}
                className="bg-[#111113] border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[#b30d29] text-2xl font-bold block mb-4">
                    {step.num}
                  </span>
                  <h3 className="text-white text-xl font-bold mb-4">
                    {step.title}
                  </h3>
                  <ul className="space-y-2 text-gray-400 text-xs sm:text-sm">
                    {step.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-400 block" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ 4. SERVICES USED BY DEVELOPERS ══════════════ */}
      <section className="bg-white py-16 lg:py-20 px-6 lg:px-10 text-black">
        <div className="max-w-7xl mx-auto w-full">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-[#111827] mb-3">
              Services used by our{" "}
              <span className="text-[#b30d29]">Mobile App</span> Developers
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm md:text-base max-w-3xl">
              Our mobile app developers deliver scalable, robust, and feature-rich Android and iOS applications tailored to your business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {servicesList.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="group p-6 rounded-2xl bg-white border border-gray-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:border-[#b30d29] hover:shadow-md transition flex flex-col justify-between min-h-[130px] no-underline"
              >
                <div>
                  <span className="font-bold text-sm text-[#111827] group-hover:text-[#b30d29] transition block mb-2">
                    {item.title}
                  </span>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#b30d29] mt-4 inline-block">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ 5. POWERFUL & SCALABLE ══════════════ */}
      <section className="py-16 lg:py-20 px-6 lg:px-10 bg-black text-white">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-5">
                Powerful &amp; Scalable
                <br />
                Mobile App
                <br />
                Development Solutions
              </h2>
              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed mb-6 max-w-xl">
                Our mobile apps are engineered for low-latency API sync, encrypted offline storage, biometric login, and seamless Play Store and App Store deployments.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center bg-[#b30d29] hover:bg-red-700 transition text-white px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold"
              >
                Start Your Mobile Project →
              </Link>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Image
                src="/assets/images/service/app/mobile-cloud-architecture.png"
                alt="Powerful & Scalable Mobile App Cloud Architecture"
                width={600}
                height={375}
                className="w-full max-w-xl h-auto object-contain rounded-2xl border border-white/10 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 6. WHY CHOOSE GUPTA TECH WEB ══════════════ */}
      <section className="bg-white py-16 lg:py-20 px-6 lg:px-10 text-black">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-2xl md:text-3xl font-bold text-[#111827] mb-3">
            Why choose <span className="text-[#b30d29]">Gupta Tech Web</span>
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-10 max-w-4xl">
            Gupta Tech Web specializes in building secure, scalable, and performance-driven mobile applications designed to accelerate your business growth and maximize customer engagement.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left 2 cols - 3 items */}
            <div className="lg:col-span-2 space-y-8">
              {whyItems.map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-[#b30d29] font-bold text-lg">⚙</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#111827] text-base sm:text-lg mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right dark card */}
            <div className="bg-[#18181b] text-white rounded-2xl p-8 border border-gray-800">
              <div className="w-10 h-10 rounded-lg bg-red-900/30 flex items-center justify-center mb-6">
                <span className="text-[#b30d29] font-bold text-lg">⚙</span>
              </div>
              <h3 className="font-bold text-lg sm:text-xl mb-4">
                Mobile Excellence
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                Investing in custom mobile app development allows you to create a unique experience tailored to your mobile users using modern frameworks and native APIs.
              </p>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-8">
                Our apps offer top-tier performance, offline capabilities, and high conversion design.
              </p>
              <Link
                href="/contact"
                className="inline-block border border-gray-600 text-white text-xs font-semibold px-5 py-2.5 rounded-lg hover:border-[#b30d29] hover:text-[#b30d29] transition"
              >
                Contact →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 7. TECH STACK WE USE ══════════════ */}
      <section className="py-16 lg:py-20 px-6 lg:px-10 bg-black text-white">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-3xl font-bold text-center mb-12">
            Mobile Tech <span className="text-[#b30d29]">Stack</span> We Use
          </h2>

          {/* 18 Tile Grid (3 rows x 6 cols) */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {techLogos.map((num, i) => (
              <div
                key={i}
                className="bg-[#18181c] border border-white/5 rounded-2xl p-5 aspect-square flex items-center justify-center hover:border-white/20 transition"
              >
                <Image
                  src={`/assets/images/service/tech${num}.png`}
                  alt={`Technology icon ${num}`}
                  width={44}
                  height={44}
                  className="object-contain max-h-12 w-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ 8. FAQ ══════════════ */}
      <section className="w-full py-16 lg:py-20 px-6 lg:px-10 bg-white text-gray-900 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Left Column */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">FAQ's</h2>
              <h3 className="text-2xl font-bold text-[#b30d29] mb-3">
                Have questions ?
              </h3>
              <p className="font-semibold text-gray-700 mb-3 text-sm">
                We got answers.
              </p>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-6">
                Gupta Tech Web specializes in building secure, scalable, and performance-driven mobile applications designed to accelerate your business growth and maximize online success.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center text-xs font-semibold border border-gray-300 text-gray-800 hover:border-[#b30d29] hover:text-[#b30d29] hover:bg-gray-50 transition px-5 py-2.5 rounded-lg"
              >
                Contact us →
              </Link>
            </div>

            {/* Right Column Accordion */}
            <div className="lg:col-span-2">
              <h5 className="text-[#b30d29] font-semibold mb-4 text-sm">
                Mobile App Consultation &amp; Delivery
              </h5>
              {faqs.map((faq, i) => (
                <FaqItem key={i} faq={faq} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 9. STRATEGIC SERVICES BANNER ══════════════ */}
      <section
        className="relative min-h-[300px] flex items-center bg-cover bg-center text-white overflow-hidden py-16 lg:py-20 px-6 lg:px-10"
        style={{ backgroundImage: imageBackground("/assets/images/service/bottom-bg.webp") }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl font-bold max-w-xl mb-6 leading-tight">
            Strategic Mobile App Services Designed to Transform Your Business
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center text-sm font-semibold border border-white/80 text-white hover:bg-white hover:text-black transition px-6 py-2.5 rounded-lg"
          >
            Get Our Quote →
          </Link>
        </div>
      </section>
    </>
  );
}
