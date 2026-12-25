"use client";

import { imageBackground } from "@/lib/image-url";
import { useHeroBackground } from "@/hooks/useHeroBackground";
import Image from "@/components/SiteImage";
import Link from "@/components/IntentLink";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  Code2,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Landmark,
  Lightbulb,
  Plane,
  Rocket,
  ShoppingCart,
  Store,
  Truck,
  UtensilsCrossed,
} from "lucide-react";

import TestimonialSkeleton from "@/components/TestimonialSkeleton";
import BlogSkeleton from "@/components/BlogSkeleton";
import TeamSkeleton from "@/components/TeamSkeleton";
import PhoneCountryInput from "@/components/PhoneCountryInput";
import {
  DEFAULT_COUNTRY_CODE,
  MAX_FULL_NAME_LENGTH,
  MAX_MESSAGE_LENGTH,
  formatPhoneWithCountryCode,
  sanitizePersonName,
  validateEmailAddress,
  validateMessageText,
  validatePersonName,
  validatePhoneNumber,
} from "@/lib/form-validation";

const TestimonialSwiper = dynamic(() => import("@/components/TestimonialSwiper"), {
  ssr: false,
  loading: () => <TestimonialSkeleton count={6} />,
});
const TeamSwiper = dynamic(() => import("@/components/TeamSwiper"), {
  ssr: false,
  loading: () => <TeamSkeleton count={4} />,
});

function useSectionData(url, errorMessage) {
  const sectionRef = useRef(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const response = await fetch(url, { cache: "no-store", signal: controller.signal });
        if (controller.signal.aborted) return;
        if (!response.ok) {
          console.warn(`GET ${url} returned HTTP ${response.status}`);
          setResult({ error: errorMessage });
          return;
        }
        const { data } = await response.json();
        if (!controller.signal.aborted) setResult({ data: data ?? [] });
      } catch (error) {
        if (controller.signal.aborted) return;
        console.warn(errorMessage, error);
        setResult({ error: errorMessage });
      }
    };

    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || controller.signal.aborted) return;
        observer.disconnect();
        load();
      }, { rootMargin: "600px 0px" });
      observer.observe(sectionRef.current);
    } else {
      load();
    }

    return () => {
      observer?.disconnect();
      controller.abort();
    };
  }, [url, errorMessage]);

  return [sectionRef, result];
}



// ─── Data ─────────────────────────────────────────────────────────────────────

const aboutItems = [
  {
    icon: "/assets/images/hero/hero-about-icon1.png",
    title: "Custom Software Development",
    text: "We engineer bespoke software designed to solve your unique operational challenges. From automating internal workflows to building large-scale ERP systems, our solutions are built for high performance, reliability, and long-term scalability.",
    titleClass: "text-[#0f172a]",
  },
  {
    icon: "/assets/images/hero/hero-about-icon2.png",
    title: "Full-Stack Web Engineering",
    text: "Moving beyond simple websites, we build progressive web applications (PWAs) and enterprise-grade portals. Using a modern stack (MERN/MEAN), we ensure your platform is lightning-fast, SEO-optimized, and capable of handling millions of requests.",
    titleClass: "text-[#0f172a]",
  },
  {
    icon: "/assets/images/hero/hero-about-icon1.png",
    title: "Mobile App Development",
    text: "Deliver seamless mobile experiences across iOS and Android platforms. Our mobile applications are built with user-centric design, robust security, and cross-platform compatibility to ensure maximum reach.",
    titleClass: "text-[#0f172a]",
  },
  {
    icon: "/assets/images/hero/hero-about-icon1.png",
    title: "UI/UX & Digital Marketing",
    text: "We combine stunning interfaces with data-driven marketing strategies. From wireframing intuitive designs to executing SEO and social media campaigns, we help you acquire and retain customers.",
    titleClass: "text-[#0f172a]",
  },
];

const stats = [
  { num: "455+", text: "Web Development\nProject" },
  { num: "200+", text: "App Development\nProject" },
  { num: "150+", text: "Digital Marketing" },
];

const expertiseCards = [
  {
    title: "Web Development",
    href: "/service/web",
    desc: "Developing smart, secure, and future-ready websites, custom web apps, and scalable e-commerce platforms tailored for speed and growth.",
  },
  {
    title: "App Development",
    href: "/service/app",
    desc: "Building powerful, user-friendly mobile apps for iOS and Android with seamless performance, modern UI/UX, and cross-platform support.",
  },
  {
    title: "Digital Marketing",
    href: "/service/digital-marketing",
    desc: "Growing your brand with data-driven SEO, social media, and performance marketing strategies that boost visibility and conversions.",
  },
  {
    title: "AI / ML",
    href: "/service/app/machine-learning",
    desc: "Leveraging AI, machine learning, and intelligent automation to build predictive analytics, chatbots, and smart business solutions.",
  },
];

// Industries: col1=[2 items], col2=[1], col3=[2], col4=[1], col5=[2], col6=[1]
const industryGroups = [
  [
    {
      label: "Healthcare",
      href: "/industry/healthcare",
      icon: HeartPulse,
      iconBg: "bg-rose-50 text-rose-600",
    },
    {
      label: "FinTech",
      href: "/industry/fintech-application",
      icon: Landmark,
      iconBg: "bg-emerald-50 text-emerald-600",
    },
  ],
  [
    {
      label: "E-Commerce",
      href: "/industry/e-commerce",
      icon: ShoppingCart,
      iconBg: "bg-orange-50 text-orange-600",
    },
  ],
  [
    {
      label: "Real Estate",
      href: "/industry/realestate",
      icon: Building2,
      iconBg: "bg-blue-50 text-blue-600",
    },
    {
      label: "Food & Dining",
      href: "/industry/restaurant",
      icon: UtensilsCrossed,
      iconBg: "bg-amber-50 text-amber-600",
    },
  ],
  [
    {
      label: "Travel",
      href: "/industry/travel",
      icon: Plane,
      iconBg: "bg-sky-50 text-sky-600",
    },
  ],
  [
    {
      label: "Supply Chain",
      href: "/industry/supply-chain",
      icon: Truck,
      iconBg: "bg-violet-50 text-violet-600",
    },
    {
      label: "Retail & POS",
      href: "/industry/retail",
      icon: Store,
      iconBg: "bg-teal-50 text-teal-600",
    },
  ],
  [
    {
      label: "Education",
      href: "/industry/tutor",
      icon: GraduationCap,
      iconBg: "bg-indigo-50 text-indigo-600",
    },
  ],
];

const techLogos = [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8];

const testimonials = [
  { id: 1, img: "/assets/images/hero/client-img1.png", name: "David Henderson", project: "E-Commerce Replatforming", text: "Gupta Tech Web transformed our online store. The new architecture is blazingly fast, and we saw a 40% increase in conversions within the first month. Highly recommended team!", rating: 5 },
  { id: 2, img: "/assets/images/hero/client-img2.png", name: "Michael Chang", project: "Logistics Dashboard", text: "Our supply chain operations were completely modernized. Gupta Tech Web engineered a custom dashboard that gives us real-time insights, saving us countless hours of manual work.", rating: 5 },
  { id: 3, img: "/assets/images/hero/client-img3.png", name: "Sarah Collins", project: "Healthcare CRM App", text: "They delivered our mobile application ahead of schedule. The team was incredibly responsive, and their attention to UI/UX details made the app extremely intuitive for our medical staff.", rating: 5 },
  { id: 4, img: "/assets/images/hero/client-img1.png", name: "Emma Robertson", project: "SEO & Digital Strategy", text: "Their digital marketing expertise is unmatched. Our organic traffic doubled in just 6 months, and the quality of leads has improved significantly. A fantastic partner for growth.", rating: 5 },
  { id: 5, img: "/assets/images/hero/client-img2.png", name: "James O'Connor", project: "Fintech Web App", text: "Security and compliance were our top priorities, and Gupta Tech Web delivered perfectly. Their backend engineering is world-class, ensuring our transactions are safe and lightning fast.", rating: 5 },
];

const teamMembers = [
  { id: 1, name: "Jennifer", designation: "CEO & Founder", img: "/assets/images/hero/team-demo.png" },
  { id: 2, name: "Alexander Reed", designation: "Chief Technology Officer", img: "/assets/images/hero/team-demo.png" },
  { id: 3, name: "Sophia Chen", designation: "VP of Product & Design", img: "/assets/images/hero/team-demo.png" },
  { id: 4, name: "Marcus Vance", designation: "Head of AI & Engineering", img: "/assets/images/hero/team-demo.png" },
  { id: 5, name: "Emily Watson", designation: "Lead UI/UX Designer", img: "/assets/images/hero/team-demo.png" },
  { id: 6, name: "David Miller", designation: "Senior Full Stack Dev", img: "/assets/images/hero/team-demo.png" },
  { id: 7, name: "Rachel Adams", designation: "Marketing Director", img: "/assets/images/hero/team-demo.png" },
  { id: 8, name: "Daniel Kim", designation: "DevOps Lead", img: "/assets/images/hero/team-demo.png" },
];

const blogPosts = [
  { img: "/assets/images/hero/blog-img1.png", title: "8 Creative Ways to Repurpose Your Webinar Content", slug: "8-creative-ways-to-repurpose-your-webinar-content" },
  { img: "/assets/images/hero/blog-img2.png", title: "Why Webinars Are the #1 Lead Generation Marketing Strategy, You May Not Be Thinking About", slug: "why-webinars-are-the-1-lead-generation-marketing-strategy" },
  { img: "/assets/images/hero/blog-img3.png", title: "How to Drive Qualified Pipeline and Enable Sales After Your Webinar Wraps", slug: "how-to-drive-qualified-pipeline-and-enable-sales-after-your-webinar-wraps" },
];


// ─── Page ─────────────────────────────────────────────────────────────────────

function IndustryCircleCard({ item, active, onSelect, className = "" }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      showFeedback={false}
      onClick={onSelect}
      className={`group w-[136px] h-[136px] rounded-full p-3 flex flex-col items-center justify-center border transition-all duration-300 cursor-pointer no-underline ${
        active
          ? "bg-[#B30D29] border-[#B30D29] shadow-[0_14px_30px_rgba(179,13,41,0.25)] scale-105"
          : "bg-white border-gray-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.06)] hover:bg-[#B30D29] hover:border-[#B30D29] hover:shadow-[0_14px_30px_rgba(179,13,41,0.22)] hover:scale-105 active:bg-[#B30D29] active:scale-105"
      } ${className}`}
    >
      <span
        className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
          active
            ? `bg-white shadow-sm ${item.iconBg.split(" ").find((c) => c.startsWith("text-")) || "text-[#B30D29]"}`
            : `${item.iconBg} group-hover:bg-white group-hover:shadow-sm group-active:bg-white`
        }`}
      >
        <Icon
          className="w-6 h-6 transition-transform duration-300 group-hover:scale-110"
          strokeWidth={2}
          aria-hidden="true"
        />
      </span>

      <small
        className={`text-center text-xs mt-2 font-semibold leading-tight tracking-tight transition-colors duration-300 ${
          active ? "text-white" : "text-[#0f172a] group-hover:text-white group-active:text-white"
        }`}
      >
        {item.label}
      </small>
    </Link>
  );
}

export default function HomePage() {
  const heroBackground = useHeroBackground();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: DEFAULT_COUNTRY_CODE,
    phone: "",
    message: ""
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [portfolioRef, portfolioData] = useSectionData(
    "/api/portfolio?limit=10",
    "Failed to load portfolio projects.",
  );
  const [blogsRef, blogs] = useSectionData("/api/blog?limit=3", "Failed to load blogs.");
  const [testimonialsRef, testimonialData] = useSectionData(
    "/api/testimonials?limit=10",
    "Failed to load testimonials.",
  );
  const [teamRef, team] = useSectionData("/api/teams", "Failed to load team members.");
  const [clickedBlogSlug, setClickedBlogSlug] = useState(null);
  const [activeIndustry, setActiveIndustry] = useState(null);
  const [activeExpertise, setActiveExpertise] = useState(null);

  const validateHomeField = (field, values) => {
    switch (field) {
      case "name":
        return validatePersonName(values.name, "Full name", {
          required: true,
          minLength: 2,
          maxLength: MAX_FULL_NAME_LENGTH,
        });
      case "email":
        return validateEmailAddress(values.email);
      case "phone":
        return validatePhoneNumber(values.phone, values.countryCode, { required: true });
      case "message":
        return validateMessageText(values.message, {
          required: true,
          minLength: 10,
          maxLength: MAX_MESSAGE_LENGTH,
        });
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let nextValue = value;

    if (name === "name") {
      nextValue = sanitizePersonName(value, MAX_FULL_NAME_LENGTH);
    } else if (name === "email") {
      nextValue = value.replace(/\s/g, "");
    } else if (name === "message") {
      nextValue = value.slice(0, MAX_MESSAGE_LENGTH);
    }

    setFormData((prev) => {
      const updated = { ...prev, [name]: nextValue };
      if (fieldErrors[name]) {
        setFieldErrors((errs) => ({ ...errs, [name]: validateHomeField(name, updated) }));
      }
      return updated;
    });
  };

  const handleBlur = (field) => {
    setFieldErrors((prev) => ({ ...prev, [field]: validateHomeField(field, formData) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {
      name: validateHomeField("name", formData),
      email: validateHomeField("email", formData),
      phone: validateHomeField("phone", formData),
      message: validateHomeField("message", formData),
    };
    const cleanedErrors = Object.fromEntries(Object.entries(errors).filter(([, msg]) => msg));
    setFieldErrors(cleanedErrors);

    if (Object.keys(cleanedErrors).length > 0) {
      setStatus({ type: "error", message: "Please fix the highlighted fields before submitting." });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formatPhoneWithCountryCode(formData.countryCode, formData.phone),
          message: formData.message.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: "success", message: "Message sent successfully!" });
        setFieldErrors({});
        setFormData({
          name: "",
          email: "",
          countryCode: DEFAULT_COUNTRY_CODE,
          phone: "",
          message: ""
        });
      } else {
        setStatus({ type: "error", message: data.error || "Failed to submit request." });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: "error", message: "An error occurred. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-section">
        <div
          className="hero-content p-5 pt-[100px] lg:pt-[120px] xl:pt-[140px] 2xl:pt-[160px] flex items-center w-full text-white min-h-[500px] md:min-h-[550px] lg:min-h-[600px] xl:min-h-[680px] 2xl:min-h-[750px]"
          style={{
            backgroundImage: heroBackground,
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="hero-text py-5 xl:py-8 2xl:py-12 px-4 md:px-6 lg:px-8 xl:px-12 2xl:px-16 max-w-7xl mx-auto w-full">
            <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold leading-tight">
              We Build <span className="text-[#B30D29]">Digital </span>
              <br className="hidden md:block" /> Experiences
            </h1>
            <p className="text-lg md:text-xl xl:text-2xl 2xl:text-3xl mt-4 xl:mt-6 2xl:mt-8 max-w-2xl xl:max-w-3xl 2xl:max-w-4xl text-gray-200">
              Empowering businesses with innovative and <br /> next-gen IT Solutions.
            </p>
            <div className="mt-4 xl:mt-6 2xl:mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#B30D29] text-white bg-[#B30D29] hover:bg-[#9a0b23] transition duration-200 px-5 py-2 xl:px-6 xl:py-3 2xl:px-8 2xl:py-4 rounded-[8px] xl:rounded-[10px] 2xl:rounded-[12px] no-underline font-medium xl:text-lg 2xl:text-xl"
              >
                Let Get Started <span className="text-white">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT US ── */}
      <section className="bg-white py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#0f172a] mb-4">About Us</h2>
          <p className="text-base lg:text-base font-medium text-[#0f172a] leading-relaxed mb-6 max-w-4xl">
            Increase operational efficiency, reduce costs, and drive productivity through<br />
            custom-built digital solutions. Our expert teams specialize in building scalable and innovative platforms.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 lg:col-span-4 py-4">
              <Image
                src="/assets/images/hero/hero-about.png"
                alt="About Us"
                width={500}
                height={400}
                className="w-full h-auto rounded-2xl shadow-sm"
              />
            </div>
            <div className="md:col-span-7 lg:col-span-8">
              <div className="relative">
                {/* Left red bar */}
                <div
                  className="absolute top-4 bottom-4 bg-[#B30D29]"
                  style={{ width: "4px", left: "44px" }}
                />
                {/* Scrollable feature list */}
                <div
                  className="scrollbar-hide overflow-y-auto px-4 py-4"
                  style={{ maxHeight: "480px" }}
                >
                  {aboutItems.map((item, i) => (
                    <div key={i} className="flex mb-6 last:mb-0 items-start">
                      <div className="shrink-0 mr-5">
                        <div
                          className="bg-white rounded-full flex shrink-0 items-center justify-center relative border border-slate-300 shadow-[0_6px_16px_-2px_rgba(15,23,42,0.16),0_2px_6px_-1px_rgba(15,23,42,0.08)] z-10"
                          style={{ width: "60px", height: "60px" }}
                        >
                          <Image src={item.icon} width={32} height={32} alt="" />
                        </div>
                      </div>
                      <div className="flex-grow pl-1">
                        <h3 className={`${item.titleClass} text-xl lg:text-2xl font-bold mb-2`}>{item.title}</h3>
                        <p className="text-base lg:text-lg text-gray-700 leading-relaxed font-normal">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────── OUR EXPERTISE ─────────────── */}
      <section className="py-16 lg:py-20 px-6 lg:px-10 text-white">
        <div className="max-w-7xl mx-auto w-full">
          {/* Heading */}
          <div className="mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold mb-3">
              Our Expertise
            </h2>

            <p className="text-base lg:text-lg text-gray-300 max-w-4xl leading-7">
              We design and develop tailored digital solutions that streamline
              operations, optimize costs, and empower businesses to achieve peak
              performance.
            </p>
          </div>

          {/* Main Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">

            {/* ================= LEFT STATS ================= */}
            <div className="lg:col-span-1 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">

              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="group
                       bg-[#1F2025]
                       border border-white/10
                       rounded-2xl
                       h-[145px]
                       px-5
                       py-4
                       flex flex-col
                       justify-center
                       transition-all duration-300
                       hover:border-[#b30d29]"
                >
                  <h3 className="text-4xl font-bold text-white group-hover:text-[#b30d29] transition-colors duration-300">
                    {stat.num}
                  </h3>

                  <p className="text-sm text-gray-300 mt-2 whitespace-pre-line leading-6">
                    {stat.text}
                  </p>
                </div>
              ))}

            </div>

            {/* ================= RIGHT SERVICE CARDS ================= */}
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">

              {expertiseCards.map((card, index) => {
                const isSelected = activeExpertise === index;
                return (
                  <Link
                    key={index}
                    href={card.href}
                    showFeedback={false}
                    onClick={() => setActiveExpertise(index)}
                    className={`group
                         border
                         ${isSelected
                           ? "border-[#B30D29] ring-1 ring-[#B30D29]"
                           : "border-white/10 hover:border-white active:border-[#B30D29] focus-visible:border-[#B30D29]"}
                         rounded-2xl
                         min-h-[220px]
                         p-6
                         flex flex-col
                         justify-between
                         transition-all duration-300
                         hover:-translate-y-1
                         shadow-lg
                         no-underline
                         cursor-pointer`}
                    style={{
                      background:
                        `${imageBackground("/assets/images/hero/card-bg.png")} center/cover no-repeat`,
                    }}
                  >
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2.5">
                        {card.title}
                      </h3>

                      <p className="text-sm lg:text-[15px] text-gray-200 leading-6">
                        {card.desc}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`w-10 h-10 rounded-full border
                           flex items-center justify-center
                           transition mt-3 ${
                             isSelected
                               ? "border-[#B30D29] bg-[#B30D29]/20"
                               : "border-white hover:bg-white/20"
                           }`}
                    >
                      →
                    </span>
                  </Link>
                );
              })}

            </div>

          </div>
        </div>
      </section>
      {/* ── INDUSTRIES WE EMPOWER ── */}
      <section ref={testimonialsRef} className="py-16 lg:py-20 px-6 lg:px-10 bg-white" suppressHydrationWarning>
        <div className="max-w-7xl mx-auto w-full text-[#0f172a]">
          <h2 className="text-[#0f172a] text-2xl lg:text-3xl font-bold mb-4">
            Industries We Empower
          </h2>

          <p className="text-base lg:text-lg text-[#0f172a] leading-relaxed mb-8 max-w-4xl">
            Enhance operational efficiency, minimize costs, and accelerate growth
            with intelligent, custom-built digital solutions powered by our expert
            development teams.
          </p>

          {/* ================= Mobile / Tablet ================= */}
          <div className="flex flex-col gap-6 lg:hidden mt-10 mb-6">
            {industryGroups.map((group, gi) => (
              <div
                key={gi}
                className={`grid gap-6 justify-center justify-items-center ${group.length === 1 ? "grid-cols-1" : "grid-cols-2 max-w-[320px] mx-auto"
                  }`}
              >
                {group.map((item, ii) => (
                  <IndustryCircleCard
                    key={ii}
                    item={item}
                    active={activeIndustry === item.label}
                    onSelect={() =>
                      setActiveIndustry((prev) => (prev === item.label ? null : item.label))
                    }
                  />
                ))}
              </div>
            ))}
          </div>

          {/* ================= Desktop Zigzag ================= */}
          <div className="hidden lg:flex justify-between items-start mt-20">

            {industryGroups.map((group, gi) => (
              <div
                key={gi}
                className={`flex flex-col items-center ${group.length === 1 ? "pt-[75px]" : ""
                  }`}
              >
                {group.map((item, ii) => (
                  <IndustryCircleCard
                    key={ii}
                    item={item}
                    active={activeIndustry === item.label}
                    onSelect={() =>
                      setActiveIndustry((prev) => (prev === item.label ? null : item.label))
                    }
                    className="mb-6"
                  />
                ))}
              </div>
            ))}

          </div>
        </div>
      </section>
      {/* ── PORTFOLIO ── */}
      <section ref={portfolioRef} className="relative bg-[#0b0b0b] text-white py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Our Portfolio</h2>
          <p className="text-base lg:text-lg text-gray-300 leading-relaxed mb-8 max-w-5xl">
            Showcasing innovation, creativity, and results through impactful digital solutions crafted for real-world success. From custom web platforms and enterprise SaaS dashboards to mobile applications and high-converting eCommerce systems, explore how we pair strategic UI/UX design with scalable modern engineering to drive measurable business growth.
          </p>
          <div className="flex flex-wrap -mx-3 relative">

            {/* Portfolio items — scrollable */}
            <div className="w-full lg:w-10/12 px-3">
              <div
                className="scrollbar-hide overflow-y-auto snap-y snap-mandatory lg:pr-4"
                style={{ maxHeight: "480px" }}
              >
                {!portfolioData ? (
                  [...Array(2)].map((_, i) => (
                    <div
                      key={i}
                      className="bg-[#212529] rounded-[1rem] p-6 mb-6 animate-pulse border border-white/5"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-5">
                          <div className="w-full h-[210px] rounded-xl bg-[#2e3338]" />
                        </div>
                        <div className="md:col-span-7 space-y-3">
                          <div className="h-5 w-16 rounded bg-[#2e3338]" />
                          <div className="h-7 w-2/3 rounded bg-[#2e3338]" />
                          <div className="h-4 w-full rounded bg-[#2e3338]" />
                          <div className="h-4 w-5/6 rounded bg-[#2e3338]" />
                        </div>
                      </div>
                    </div>
                  ))
                ) : portfolioData.error ? (
                  <div className="text-red-400 font-semibold p-4 text-center">{portfolioData.error}</div>
                ) : portfolioData.data.length === 0 ? (
                  <div className="text-gray-400 p-6 text-center">No portfolio projects available yet.</div>
                ) : (
                  portfolioData.data.map((item, i) => {
                    const projectHref = item.href || `/portfolio/${item.slug || item.id}`;
                    const displayNum = item.num || String(i + 1).padStart(2, "0");
                    return (
                      <div
                        key={item.id || i}
                        className="bg-[#212529] rounded-[1rem] p-6 text-white mb-6 snap-start border border-white/5 hover:border-red-600/40 transition"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                          <div className="md:col-span-5">
                            <Link href={projectHref} className="block no-underline">
                              <Image
                                src={item.img || "/uploads/portfolio/gtw-company-website-showcase.jpg"}
                                alt={item.title}
                                width={500}
                                height={300}
                                className="w-full h-auto rounded-xl object-contain"
                              />
                            </Link>
                          </div>
                          <div className="md:col-span-7 space-y-3">
                            <div className="flex flex-wrap items-center gap-3">
                              <span className="text-xl font-bold text-[#B30D29]">{displayNum}</span>
                              {item.category && (
                                <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-gray-200 border border-white/10">
                                  {item.category}
                                </span>
                              )}
                            </div>
                            <Link href={projectHref} className="block no-underline text-white hover:text-red-400 transition-colors">
                              <h3 className="text-2xl lg:text-3xl font-bold">{item.title}</h3>
                            </Link>
                            <p className="text-base lg:text-lg text-gray-300 leading-relaxed">{item.text}</p>
                            <div className="flex flex-wrap items-center gap-3 pt-1">
                              <Link
                                href={projectHref}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B30D29] hover:bg-[#9a0b23] text-white text-sm font-semibold no-underline transition"
                              >
                                <span>View Case Study</span>
                                <ArrowRight size={14} />
                              </Link>
                              {item.projectUrl && (
                                <a
                                  href={item.projectUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 hover:border-[#B30D29] text-white hover:text-red-400 text-sm font-semibold no-underline transition"
                                >
                                  <span>Visit Live Site</span>
                                  <ExternalLink size={14} />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Vertical line with moving dot — desktop only */}
            <div className="w-full lg:w-2/12 px-3 hidden lg:block relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[4px] h-full bg-[#555]" />
              <div className="absolute left-1/2 -translate-x-1/2 w-[14px] h-[14px] rounded-full bg-white animate-[moveDot_6s_linear_infinite]" />
            </div>

          </div>
        </div>
      </section>

      {/* ── TECH LOGOS AUTO-SCROLL ── */}
      <div className="py-4 lg:py-5 overflow-hidden">
        <div className="flex gap-12 animate-[slide_12s_linear_infinite]">
          {techLogos.map((n, i) => (
            <div key={i} className="shrink-0">
              <Image
                src={`/assets/images/icon/tech${n}.png`}
                alt={`Tech ${n}`}
                width={80}
                height={48}
                className="object-contain"
                style={{ height: "48px", width: "auto" }}
              />
            </div>
          ))}
        </div>
      </div>
      <section className="py-16 lg:py-20 px-6 lg:px-10 bg-white" suppressHydrationWarning>
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#0f172a] mb-4">Testimonials</h2>
          <p className="text-base lg:text-lg text-[#0f172a] leading-relaxed mb-8 max-w-4xl">
            We take pride in building lasting partnerships through quality work, timely delivery, and transparent
            communication. Our client testimonials reflect the trust and satisfaction we strive to achieve in every project.
          </p>
          {!testimonialData ? (
            <TestimonialSkeleton count={6} />
          ) : testimonialData.error ? (
            <div className="text-red-500 font-semibold p-4 text-center">{testimonialData.error}</div>
          ) : (
            <TestimonialSwiper testimonials={testimonialData.data} />
          )}
        </div>
      </section>

      {/* ── OUR TEAMS ── */}
      <section ref={teamRef} className="py-16 lg:py-20 px-6 lg:px-10 text-white">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">Our Teams</h2>
          <p className="text-base lg:text-lg text-gray-300 leading-relaxed mb-8 max-w-4xl">
            Showcasing innovation, creativity, and results through impactful digital solutions.
          </p>
          {!team ? (
            <TeamSkeleton count={4} />
          ) : team.error ? (
            <div className="text-red-500 font-semibold p-4 text-center">{team.error}</div>
          ) : (
            <TeamSwiper teamMembers={team.data} />
          )}
        </div>
      </section>

      {/* ── BLOG ── */}
      <section ref={blogsRef} className="py-16 lg:py-20 px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#0f172a] mb-4">Blog</h2>
          <p className="text-base lg:text-base text-[#0f172a] leading-relaxed mb-8 max-w-4xl">
            We take pride in building lasting partnerships through quality work, timely delivery,
            and transparent communication. Our client testimonials reflect the trust and satisfaction
            we strive to achieve in every project.
          </p>
          {!blogs ? (
            <BlogSkeleton count={3} />
          ) : blogs.error ? (
            <div className="text-red-500 font-semibold p-4 text-center">{blogs.error}</div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogs.data.map((item, i) => (
                  <div key={item.id || i} className="h-full flex flex-col gap-3">
                    <Image
                      src={item.img || "/assets/images/hero/blog-img1.png"}
                      alt={item.title || "blog"}
                      width={400}
                      height={250}
                      className="w-full h-[250px] object-cover rounded mb-1"
                    />
                    <span className="inline-flex items-center px-3 py-1 border border-slate-300 rounded-[24px] text-[#0f172a] w-fit text-sm font-medium">
                      {item.category || "Blog"}
                    </span>
                    <h3 className="text-xl lg:text-2xl font-bold text-[#0f172a] line-clamp-2">
                      {item.title}
                    </h3>
                    <div className="mt-auto pt-1">
                      <Link
                        href={`/blog/${item.slug || item.id}`}
                        className="text-red-600 no-underline text-base font-semibold hover:underline inline-flex items-center gap-1.5"
                        onClick={() => setClickedBlogSlug(item.slug || item.id)}
                      >
                        {(clickedBlogSlug === (item.slug || item.id)) ? (
                          <>
                            Loading
                            <svg className="animate-spin h-4 w-4 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                          </>
                        ) : (
                          "Read More →"
                        )}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-8">
                <Link
                  href="/blog"
                  className="inline-flex items-center justify-center border border-[#0d6efd] text-[#0d6efd] hover:bg-blue-50 transition duration-200 px-6 py-3 rounded-[8px] no-underline font-semibold text-lg"
                >
                  <span className="text-[#0f172a]">Read More</span>&nbsp;→
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── CTA BANNER ── */}

      <section className="relative w-full py-12 lg:py-16 px-6 lg:px-10 overflow-hidden">
        <Image src="/assets/images/hero/bottom-img.png" alt="" fill sizes="100vw" className="object-cover" />
        <div className="relative max-w-7xl mx-auto w-full">
          <div className="relative rounded-2xl border border-white/25 bg-[#08171c]/55 backdrop-blur-md overflow-hidden shadow-2xl">
            {/* Desktop seamless desk & laptop studio visual blended from right */}
            <div
              className="hidden lg:block absolute inset-y-0 right-0 w-[74%] pointer-events-none select-none"
              style={{
                maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 18%, black 38%, black 100%)",
                WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 18%, black 38%, black 100%)",
              }}
            >
              <Image
                src="/assets/images/hero/cta-banner-desk.jpg"
                alt=""
                fill
                sizes="(min-width: 1280px) 980px, 75vw"
                className="object-cover object-[58%_100%]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#07181d]/55 via-transparent to-black/25" />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 px-7 sm:px-10 lg:px-14 pt-9 pb-0 lg:pt-6 lg:pb-10 lg:min-h-[395px] xl:min-h-[420px]">
              {/* Left CTA Copy */}
              <div className="lg:col-span-5 flex flex-col justify-center items-start text-white">
                <h2 className="font-bold text-3xl sm:text-4xl lg:text-[40px] leading-[1.15] tracking-tight">
                  From Idea to Impact <br />
                  We Build What <br />
                  <span className="text-[#ef4444]">Matters</span>
                </h2>

                <div className="h-[2px] w-36 bg-gradient-to-r from-[#ef4444] via-[#ef4444]/60 to-transparent mt-4 mb-6" />

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ef4444]/80 bg-black/35 hover:bg-[#ef4444]/20 shadow-[0_0_24px_rgba(239,68,68,0.22)] text-white transition duration-200 px-7 py-2.5 text-base font-semibold no-underline"
                >
                  Contact Us →
                </Link>
              </div>

              {/* Right Upper Workflow Arc: Idea -> Build -> Launch -> Impact */}
              <div className="lg:col-span-7 flex flex-col justify-start items-center lg:items-end lg:pb-56 xl:pb-64">
                <div className="flex items-start justify-center lg:justify-end gap-1.5 sm:gap-3">
                  {/* Step 1: Idea */}
                  <div className="flex flex-col items-center gap-1 lg:mt-3">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-amber-400/75 bg-amber-950/35 backdrop-blur-sm shadow-[0_0_22px_rgba(245,158,11,0.3)] flex items-center justify-center">
                      <Lightbulb className="w-6 h-6 sm:w-7 sm:h-7 text-amber-300" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-white/95">Idea</span>
                  </div>

                  {/* Connector 1 */}
                  <svg className="w-6 sm:w-10 h-12 text-white/75 shrink-0 mt-2 lg:mt-3" viewBox="0 0 40 24" fill="none" aria-hidden="true">
                    <path d="M2 16 Q20 10 35 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M30 4 L37 8 L31 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>

                  {/* Step 2: Build */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-sky-400/75 bg-sky-950/35 backdrop-blur-sm shadow-[0_0_22px_rgba(56,189,248,0.3)] flex items-center justify-center">
                      <Code2 className="w-6 h-6 sm:w-7 sm:h-7 text-sky-300" strokeWidth={1.9} aria-hidden="true" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-white/95">Build</span>
                  </div>

                  {/* Connector 2 */}
                  <svg className="w-6 sm:w-10 h-12 text-white/75 shrink-0 mt-1" viewBox="0 0 40 24" fill="none" aria-hidden="true">
                    <path d="M2 12 Q20 10 35 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M30 6 L37 10 L30 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>

                  {/* Step 3: Launch */}
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-red-400/85 bg-red-950/40 backdrop-blur-sm shadow-[0_0_24px_rgba(239,68,68,0.4)] flex items-center justify-center">
                      <Rocket className="w-6 h-6 sm:w-7 sm:h-7 text-red-300" strokeWidth={1.85} aria-hidden="true" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-white/95">Launch</span>
                  </div>

                  {/* Connector 3 */}
                  <svg className="w-6 sm:w-10 h-12 text-white/75 shrink-0 mt-2 lg:mt-3" viewBox="0 0 40 24" fill="none" aria-hidden="true">
                    <path d="M2 8 Q20 11 35 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M31 11 L37 17 L29 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>

                  {/* Step 4: Impact */}
                  <div className="flex flex-col items-center gap-1 lg:mt-3">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-emerald-400/75 bg-emerald-950/35 backdrop-blur-sm shadow-[0_0_22px_rgba(52,211,153,0.3)] flex items-center justify-center">
                      <svg className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-300" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M4 13l5-5 4 3 7-7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M16 4h4v4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                        <rect x="4" y="16" width="3" height="5" rx="0.75" fill="currentColor" />
                        <rect x="10.5" y="14" width="3" height="7" rx="0.75" fill="currentColor" />
                        <rect x="17" y="11" width="3" height="10" rx="0.75" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-white/95">Impact</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile / Tablet visual below text & steps */}
            <div className="lg:hidden relative mt-4">
              <div className="relative w-full aspect-[16/9] overflow-hidden">
                <Image
                  src="/assets/images/hero/cta-banner-desk.jpg"
                  alt="From Idea to Impact - Development Workspace"
                  fill
                  sizes="100vw"
                  className="object-cover object-[68%_78%]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#08171c] via-transparent to-transparent h-16" />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ── CONTACT ── */}
      <section className="contact-section py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2">Contact Us</h2>
              <p className="text-base lg:text-base text-gray-200 mb-6">Connect with our team for expert guidance.</p>
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={() => handleBlur("name")}
                    maxLength={MAX_FULL_NAME_LENGTH}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className={`w-full border bg-[#111] text-white rounded-[8px] px-4 py-3 placeholder:text-slate-400 focus:outline-none focus:ring-2 text-base ${
                      fieldErrors.name ? "border-red-500 focus:ring-red-500" : "border-slate-600 focus:ring-[#0d6efd]"
                    }`}
                    placeholder="Full Name"
                    required
                  />
                  {fieldErrors.name && <p className="text-xs text-red-400 mt-1">{fieldErrors.name}</p>}
                </div>
                <div className="mb-4">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur("email")}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`w-full border bg-[#111] text-white rounded-[8px] px-4 py-3 placeholder:text-slate-400 focus:outline-none focus:ring-2 text-base ${
                      fieldErrors.email ? "border-red-500 focus:ring-red-500" : "border-slate-600 focus:ring-[#0d6efd]"
                    }`}
                    placeholder="Email Address"
                    required
                  />
                  {fieldErrors.email && <p className="text-xs text-red-400 mt-1">{fieldErrors.email}</p>}
                </div>
                <div className="mb-4">
                  <PhoneCountryInput
                    variant="dark"
                    countryCode={formData.countryCode}
                    phone={formData.phone}
                    onCountryCodeChange={(nextCode, nextDigits) => {
                      setFormData((prev) => {
                        const updated = { ...prev, countryCode: nextCode, phone: nextDigits };
                        if (fieldErrors.phone) {
                          setFieldErrors((errs) => ({ ...errs, phone: validateHomeField("phone", updated) }));
                        }
                        return updated;
                      });
                    }}
                    onPhoneChange={(digits) => {
                      setFormData((prev) => {
                        const updated = { ...prev, phone: digits };
                        if (fieldErrors.phone) {
                          setFieldErrors((errs) => ({ ...errs, phone: validateHomeField("phone", updated) }));
                        }
                        return updated;
                      });
                    }}
                    onBlur={() => handleBlur("phone")}
                    error={fieldErrors.phone}
                    required
                  />
                </div>
                <div className="mb-4">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur("message")}
                    rows={5}
                    maxLength={MAX_MESSAGE_LENGTH}
                    aria-invalid={Boolean(fieldErrors.message)}
                    className={`w-full border bg-[#111] text-white rounded-[8px] px-4 py-3 placeholder:text-slate-400 focus:outline-none focus:ring-2 text-base ${
                      fieldErrors.message ? "border-red-500 focus:ring-red-500" : "border-slate-600 focus:ring-[#0d6efd]"
                    }`}
                    style={{ height: "120px" }}
                    placeholder="Write your message"
                    required
                  />
                  {fieldErrors.message && <p className="text-xs text-red-400 mt-1">{fieldErrors.message}</p>}
                </div>

                {status.message && (
                  <div className={`mb-4 text-base ${status.type === "success" ? "text-green-500" : "text-red-500"}`}>
                    {status.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center border border-white text-white bg-transparent hover:bg-white/10 transition duration-200 text-base font-semibold px-6 py-3 rounded-[8px] no-underline cursor-pointer disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send Message →"}
                </button>
              </form>
            </div>
            <div>
              <div className="text-center lg:text-right">
                <Image
                  src="/assets/images/hero/map.png"
                  alt="Contact Image"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
