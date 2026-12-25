"use client";

import { imageBackground } from "@/lib/image-url";
import Image from "@/components/SiteImage";
import Link from "next/link";
import { useState, useEffect } from "react";
import Pagination from "@/components/Pagination";
import { TestimonialSkeleton } from "@/components/Skeleton";

// ─── Testimonial Card ─────────────────────────────────────────────────────────

function TestimonialCard({ img, name, project, text, rating = 5 }) {
  const starsString = "★".repeat(rating || 5);

  return (
    <div className="w-full h-full">
      <div className="flex flex-col rounded-[16px] border border-slate-300 bg-white p-6 shadow-[0_6px_18px_-2px_rgba(15,23,42,0.14),0_2px_6px_-1px_rgba(15,23,42,0.08)] h-full">
        {/* Header: avatar + stars inside the bordered card */}
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="w-[64px] h-[64px] rounded-full overflow-hidden shrink-0 bg-slate-100">
            <Image
              src={img || "/assets/images/hero/client-img1.png"}
              alt={name || "Client"}
              width={64}
              height={64}
              className="w-full h-full object-cover"
              style={{ width: "64px", height: "64px" }}
            />
          </div>

          <div className="text-[22px] leading-none tracking-[1px] text-[#ffb800]">
            {starsString}
          </div>
        </div>

        {/* Body text */}
        <p className="text-[14px] leading-[21px] text-[#757575]">{text}</p>

        {/* Name + project */}
        <div className="mt-auto pt-5">
          <h5 className="mb-1 text-[18px] font-bold leading-5 text-[#bd1232]">{name}</h5>
          <p className="mb-0 text-[13px] leading-4">
            <span className="text-[#757575] pt-2">Project : </span>
            <span className="font-semibold text-[#f05263]">{project}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const INITIAL_TESTIMONIALS = [
  { id: 1, img: "/assets/images/hero/client-img1.png", name: "David Henderson", project: "E-Commerce Replatforming", text: "Gupta Tech Web transformed our online store. The new architecture is blazingly fast, and we saw a 40% increase in conversions within the first month. Highly recommended team!", rating: 5 },
  { id: 2, img: "/assets/images/hero/client-img2.png", name: "Michael Chang", project: "Logistics Dashboard", text: "Our supply chain operations were completely modernized. Gupta Tech Web engineered a custom dashboard that gives us real-time insights, saving us countless hours of manual work.", rating: 5 },
  { id: 3, img: "/assets/images/hero/client-img3.png", name: "Sarah Collins", project: "Healthcare CRM App", text: "They delivered our mobile application ahead of schedule. The team was incredibly responsive, and their attention to UI/UX details made the app extremely intuitive for our medical staff.", rating: 5 },
  { id: 4, img: "/assets/images/hero/client-img1.png", name: "Emma Robertson", project: "SEO & Digital Strategy", text: "Their digital marketing expertise is unmatched. Our organic traffic doubled in just 6 months, and the quality of leads has improved significantly. A fantastic partner for growth.", rating: 5 },
  { id: 5, img: "/assets/images/hero/client-img2.png", name: "James O'Connor", project: "Fintech Web App", text: "Security and compliance were our top priorities, and Gupta Tech Web delivered perfectly. Their backend engineering is world-class, ensuring our transactions are safe and lightning fast.", rating: 5 },
  { id: 6, img: "/assets/images/hero/client-img3.png", name: "Linda Martinez", project: "Brand Identity & UX", text: "The UI/UX team completely overhauled our legacy application. The fresh, modern interface has dramatically increased our user retention and simplified the onboarding process.", rating: 5 },
];

const TESTIMONIAL_PAGE_SIZE_OPTIONS = [
  { value: "3", label: "3" },
  { value: "6", label: "6" },
  { value: "9", label: "9" },
  { value: "12", label: "12" },
  { value: "all", label: "All" },
];

const VALID_LIMIT_VALUES = new Set(TESTIMONIAL_PAGE_SIZE_OPTIONS.map((opt) => opt.value));

function buildTestimonialUrl(nextState) {
  if (typeof window === "undefined") return "";
  const params = new URLSearchParams();
  if (nextState.page && nextState.page > 1 && nextState.perPage !== "all") {
    params.set("page", String(nextState.page));
  }
  if (nextState.perPage && nextState.perPage !== "3") {
    params.set("limit", nextState.perPage);
  }
  const qs = params.toString();
  return qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
}

function getFallbackPage(page, perPage) {
  if (perPage === "all") {
    return { items: INITIAL_TESTIMONIALS, totalPages: 1, page: 1 };
  }
  const limit = Number(perPage) || 3;
  const totalPages = Math.max(1, Math.ceil(INITIAL_TESTIMONIALS.length / limit));
  const safePage = Math.min(Math.max(1, page || 1), totalPages);
  const start = (safePage - 1) * limit;
  return {
    items: INITIAL_TESTIMONIALS.slice(start, start + limit),
    totalPages,
    page: safePage,
  };
}

export default function TestimonialPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(null);
  const [perPage, setPerPage] = useState("3");
  const [totalPages, setTotalPages] = useState(1);

  const syncUrl = (nextState) => {
    if (typeof window === "undefined") return;
    const newUrl = buildTestimonialUrl(nextState);
    if (newUrl) {
      window.history.pushState({ path: newUrl }, "", newUrl);
    }
  };

  useEffect(() => {
    function restorePagination() {
      const params = new URLSearchParams(window.location.search);
      const rawLimit = (params.get("limit") || "3").trim().toLowerCase();
      const restoredLimit = VALID_LIMIT_VALUES.has(rawLimit) ? rawLimit : "3";
      const pageNumber = Number(params.get("page"));
      const restoredPage =
        restoredLimit === "all"
          ? 1
          : Number.isSafeInteger(pageNumber) && pageNumber > 0
            ? pageNumber
            : 1;

      setPerPage(restoredLimit);
      setPage(restoredPage);
    }

    restorePagination();
    window.addEventListener("popstate", restorePagination);
    return () => window.removeEventListener("popstate", restorePagination);
  }, []);

  useEffect(() => {
    if (page === null) return;
    const controller = new AbortController();
    async function fetchTestimonials() {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: perPage,
        });
        const res = await fetch(`/api/testimonials?${params.toString()}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (res.ok) {
          const data = await res.json();
          if (!controller.signal.aborted) {
            if (Array.isArray(data.data) && data.data.length > 0) {
              setTestimonials(data.data);
              setTotalPages(data.pagination?.totalPages || 1);
              if (data.pagination?.page && data.pagination.page !== page) {
                setPage(data.pagination.page);
              }
            } else {
              const fallback = getFallbackPage(page, perPage);
              setTestimonials(fallback.items);
              setTotalPages(fallback.totalPages);
              if (fallback.page !== page) setPage(fallback.page);
            }
          }
        } else if (!controller.signal.aborted) {
          const fallback = getFallbackPage(page, perPage);
          setTestimonials(fallback.items);
          setTotalPages(fallback.totalPages);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error("Failed to fetch testimonials:", err);
          const fallback = getFallbackPage(page, perPage);
          setTestimonials(fallback.items);
          setTotalPages(fallback.totalPages);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    fetchTestimonials();
    return () => controller.abort();
  }, [page, perPage]);

  const handlePageChange = (newPage) => {
    if (newPage === page || newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
    syncUrl({ page: newPage, perPage });
    const section = document.getElementById("testimonials-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePerPageChange = (nextLimit) => {
    const validLimit = VALID_LIMIT_VALUES.has(nextLimit) ? nextLimit : "3";
    setPerPage(validLimit);
    setPage(1);
    syncUrl({ page: 1, perPage: validLimit });
  };

  const displayList = testimonials;
  const skeletonCount = perPage === "all" ? 6 : Math.min(Number(perPage) || 3, 6);

  return (
    <>{/* ── HERO ── */}
      <section className="hero-section">
        <div
          className="hero-content w-full text-white py-15"
          style={{
            background:
              `${imageBackground("/assets/images/testnomail/testnomial-bg.webp")} center/cover no-repeat`,
          }} >
          <div className="text-center text-white max-w-7xl mx-auto w-full px-6 lg:px-10" style={{ paddingTop: "140px", paddingBottom: "80px" }}>
            <h1 className="font-bold text-4xl md:text-5xl">Testimonials</h1>
            <p className="text-2xl mt-2">Partnerships Built on Performance and Reliability</p>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL CARDS ── */}
      <section id="testimonials-section" className="bg-white py-16 lg:py-20 px-6 lg:px-10" suppressHydrationWarning>
        <div className="max-w-7xl mx-auto w-full">
          {loading ? (
            <TestimonialSkeleton count={skeletonCount} />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 min-h-[350px]" suppressHydrationWarning>
              {displayList.map((item, i) => (
                <TestimonialCard key={item.id || i} {...item} />
              ))}
            </div>
          )}

          {page !== null && !loading && displayList.length > 0 && (
            <div className="pt-10">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                variant="light"
                perPage={perPage}
                perPageOptions={TESTIMONIAL_PAGE_SIZE_OPTIONS}
                onPerPageChange={handlePerPageChange}
              />
            </div>
          )}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="relative text-white py-12 lg:py-16 px-6 lg:px-10 my-10 lg:my-16 mx-4 lg:mx-auto overflow-hidden max-w-7xl"
        style={{
          background:
            `${imageBackground("/assets/images/testnomail/testnomial-bottom.webp")} center/cover no-repeat`,
        }}
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="flex flex-wrap items-center">
            {/* Left Text */}
            <div className="w-full md:w-2/3">
              <h3 className="font-bold text-2xl">Want to know about us</h3>
              <p className="mt-1">
                Get to know the team shaping innovative technology solutions.
              </p>
            </div>

            {/* Right Button */}
            <div className="w-full md:w-1/3 md:text-right text-left mt-3 md:mt-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-white text-white hover:bg-white hover:text-[#0f172a] transition-colors duration-200 px-5 py-2 rounded-[0.5rem] no-underline"
              >
                <span>Contact Us</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
