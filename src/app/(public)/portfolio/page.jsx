"use client";

import { imageBackground } from "@/lib/image-url";
import Image from "@/components/SiteImage";
import Link, { useLinkStatus } from "next/link";
import Script from "next/script";
import { useState, useEffect } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import Pagination from "@/components/Pagination";

const techLogos = [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8];

const PORTFOLIO_PAGE_SIZE_OPTIONS = [
  { value: "3", label: "3" },
  { value: "6", label: "6" },
  { value: "9", label: "9" },
  { value: "12", label: "12" },
  { value: "all", label: "All" },
];

const VALID_PORTFOLIO_LIMITS = new Set(PORTFOLIO_PAGE_SIZE_OPTIONS.map((opt) => opt.value));

function buildPortfolioUrl(nextState) {
  if (typeof window === "undefined") return "";
  const params = new URLSearchParams();
  if (nextState.page && nextState.page > 1 && nextState.perPage !== "all") {
    params.set("page", String(nextState.page));
  }
  if (nextState.perPage && nextState.perPage !== "3") {
    params.set("limit", nextState.perPage);
  }
  if (nextState.category && nextState.category !== "all") {
    params.set("category", nextState.category);
  }
  const qs = params.toString();
  return qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
}

function CaseStudyButtonLabel() {
  const { pending } = useLinkStatus();
  return pending ? <span role="status">Opening…</span> : <span>View Case Study</span>;
}

// ─── Portfolio Card ───────────────────────────────────────────────────────────

function PortfolioCard({ num, title, category, img, text, href, projectUrl, prefetchDocuments }) {
  const imageSrc = img || "/uploads/portfolio/gtw-company-website-showcase.jpg";
  const ProjectLink = prefetchDocuments ? "a" : Link;
  const linkProps = href
    ? {
        href,
        "data-portfolio-card": prefetchDocuments ? "" : undefined,
        prefetch: prefetchDocuments ? undefined : true,
      }
    : null;

  return (
    <div className="bg-[#212529] text-white rounded-2xl mb-8 overflow-hidden p-4 min-h-[380px] border border-white/5 hover:border-red-600/50 transition duration-300">
      <div className="flex flex-wrap items-center">
        {/* Image */}
        <div className="w-full md:w-1/3 p-3 text-center">
          {linkProps ? (
            <ProjectLink {...linkProps} className="block no-underline">
              <Image
                src={imageSrc}
                alt={title}
                width={400}
                height={280}
                className="w-full h-auto max-h-[280px] rounded-xl object-contain mx-auto"
              />
            </ProjectLink>
          ) : (
            <Image
              src={imageSrc}
              alt={title}
              width={400}
              height={280}
              className="w-full h-auto max-h-[280px] rounded-xl object-contain mx-auto"
            />
          )}
        </div>
        {/* Content */}
        <div className="w-full md:w-2/3 p-3 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xl font-bold text-[#B30D29]">{num}</span>
            {category && (
              <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-gray-200 border border-white/10">
                {category}
              </span>
            )}
          </div>
          {linkProps ? (
            <ProjectLink {...linkProps} className="no-underline text-white hover:text-red-400 transition-colors">
              <h2 className="text-2xl font-bold leading-snug">{title}</h2>
            </ProjectLink>
          ) : (
            <h2 className="text-2xl font-bold leading-snug">{title}</h2>
          )}
          <p className="text-base text-gray-300 leading-relaxed">{text}</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {linkProps && (
              <ProjectLink
                {...linkProps}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B30D29] hover:bg-[#9a0b23] text-white text-sm font-semibold no-underline transition"
              >
                {prefetchDocuments ? <span>View Case Study</span> : <CaseStudyButtonLabel />}
                <ArrowRight size={15} />
              </ProjectLink>
            )}
            {projectUrl && (
              <a
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 hover:border-[#B30D29] text-white hover:text-red-400 text-sm font-semibold no-underline transition"
              >
                <span>Visit Live Site</span>
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function matchesPortfolioCategory(projectCategory, targetId) {
  const projectCat = (projectCategory || "").toLowerCase();
  const active = (targetId || "").toLowerCase();
  if (!active || active === "all") return true;
  if (!projectCat) return false;
  if (active === "web" || active === "website") {
    return projectCat.includes("web") || projectCat === "website";
  }
  if (active === "mobile" || active === "applications") {
    return projectCat.includes("app") || projectCat.includes("mobile") || projectCat === "applications";
  }
  if (active === "marketing" || active === "digitalmarketing" || active === "digital-marketing") {
    return projectCat.includes("market") || projectCat.includes("digital");
  }
  const normalizedProject = projectCat.replace(/[^a-z0-9]/g, "");
  return normalizedProject.includes(active) || active.includes(normalizedProject);
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([{ id: "all", label: "All" }]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [prefetchDocuments, setPrefetchDocuments] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState("3");

  const syncUrl = (nextState) => {
    if (typeof window === "undefined") return;
    const newUrl = buildPortfolioUrl(nextState);
    if (newUrl) {
      window.history.pushState({ path: newUrl }, "", newUrl);
    }
  };

  useEffect(() => {
    function restoreStateFromUrl() {
      const params = new URLSearchParams(window.location.search);
      const rawLimit = (params.get("limit") || "3").trim().toLowerCase();
      const restoredLimit = VALID_PORTFOLIO_LIMITS.has(rawLimit) ? rawLimit : "3";
      const pageNum = Number(params.get("page"));
      const restoredPage =
        restoredLimit === "all"
          ? 1
          : Number.isSafeInteger(pageNum) && pageNum > 0
            ? pageNum
            : 1;
      const restoredCategory = (params.get("category") || "all").trim().toLowerCase();

      setPerPage(restoredLimit);
      setCurrentPage(restoredPage);
      setActiveTab(restoredCategory || "all");
    }

    restoreStateFromUrl();
    window.addEventListener("popstate", restoreStateFromUrl);
    return () => window.removeEventListener("popstate", restoreStateFromUrl);
  }, []);

  useEffect(() => {
    setPrefetchDocuments(
      process.env.NODE_ENV === "development" &&
        typeof HTMLScriptElement !== "undefined" &&
        Boolean(HTMLScriptElement.supports?.("speculationrules"))
    );
  }, []);

  useEffect(() => {
    async function loadPortfolioData() {
      setLoading(true);
      setLoadError("");
      try {
        // No explicit cache override — let the browser use the s-maxage=60
        // Cache-Control header the API now returns. This avoids a full round-trip
        // on every tab visit / back-navigation within the same 60-second window.
        const res = await fetch("/api/portfolio?limit=100", { cache: "no-store" });
        if (!res.ok) {
          setLoadError("Unable to load portfolio projects right now.");
          return;
        }
        const data = await res.json();

        const loadedProjects = Array.isArray(data.data) ? data.data : [];
        setProjects(loadedProjects);

        // Dynamically build category tabs showing ONLY categories that have at least one project
        const rawCategories =
          Array.isArray(data.categories) && data.categories.length > 0
            ? data.categories
            : Array.from(
                new Set(
                  loadedProjects
                    .map((p) => String(p.category || "").trim())
                    .filter(Boolean)
                )
              ).map((name) => ({
                name,
                slug: name.toLowerCase().replace(/[^a-z0-9]/g, ""),
              }));

        const populatedCategories = rawCategories.filter((c) => {
          const tabId = c.slug || c.name.toLowerCase().replace(/[^a-z0-9]/g, "");
          return loadedProjects.some((p) => matchesPortfolioCategory(p.category, tabId));
        });

        // Append any project categories absent from data.categories
        loadedProjects.forEach((p) => {
          const name = String(p.category || "").trim();
          if (!name) return;
          const slug = name.toLowerCase().replace(/[^a-z0-9]/g, "");
          if (!populatedCategories.some((c) => (c.slug || c.name.toLowerCase().replace(/[^a-z0-9]/g, "")) === slug)) {
            populatedCategories.push({ name, slug });
          }
        });

        const dynamicTabs = [
          { id: "all", label: "All" },
          ...populatedCategories.map((c) => ({
            id: c.slug || c.name.toLowerCase().replace(/[^a-z0-9]/g, ""),
            label: c.name,
          })),
        ];
        setCategories(dynamicTabs);
        setActiveTab((prev) =>
          dynamicTabs.some((t) => t.id === prev) ? prev : "all"
        );
      } catch (error) {
        console.warn("Portfolio fetch error:", error?.message || error);
        setLoadError("Unable to load portfolio projects right now.");
      } finally {
        setLoading(false);
      }
    }

    loadPortfolioData();
  }, []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setCurrentPage(1);
    syncUrl({ page: 1, perPage, category: tabId });
  };

  const handlePerPageChange = (nextLimit) => {
    const validLimit = VALID_PORTFOLIO_LIMITS.has(nextLimit) ? nextLimit : "3";
    setPerPage(validLimit);
    setCurrentPage(1);
    syncUrl({ page: 1, perPage: validLimit, category: activeTab });
  };

  // Filter projects by active dynamic tab
  const filtered =
    activeTab === "all"
      ? projects
      : projects.filter((p) => matchesPortfolioCategory(p.category, activeTab));

  const isShowAll = perPage === "all";
  const pageSize = isShowAll ? Math.max(filtered.length, 1) : Number(perPage) || 3;
  const totalPages = isShowAll ? 1 : Math.ceil(filtered.length / pageSize) || 1;
  const safeCurrentPage = isShowAll ? 1 : Math.min(currentPage, totalPages);
  const startIndex = isShowAll ? 0 : (safeCurrentPage - 1) * pageSize;
  const paginatedProjects = isShowAll
    ? filtered
    : filtered.slice(startIndex, startIndex + pageSize);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      syncUrl({ page: newPage, perPage, category: activeTab });
      const element = document.getElementById("portfolio-projects-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      {prefetchDocuments && paginatedProjects.length > 0 && (
        <Script id="local-portfolio-projects" type="speculationrules">
          {JSON.stringify({
            prefetch: [
              {
                where: { selector_matches: "a[data-portfolio-card]" },
                eagerness: "eager",
              },
            ],
          })}
        </Script>
      )}
      {/* ── HERO ── */}
      <section className="hero-section">
        <div
          className="relative flex items-center w-full text-white pt-24 pb-8 lg:pt-28 lg:pb-10"
          style={{
            background:
              `${imageBackground("/assets/images/protfolio/protfolio-bg.webp")} center/cover no-repeat`,
          }}
        >
          <div className="max-w-7xl mx-auto w-full px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
              {/* Text Column */}
              <div className="text-center lg:text-left">
                <h1 className="font-bold text-4xl md:text-5xl leading-tight">Our Projects</h1>
                <p className="text-lg md:text-xl mt-3 text-gray-100 font-medium">
                  Delivering Innovation Through Every Project We Build
                </p>
                <p className="text-sm md:text-base mt-3 text-gray-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  From custom web platforms and SaaS dashboards to mobile apps and enterprise systems, explore digital products engineered for speed, reliability, and measurable growth.
                </p>
                <p className="text-sm md:text-base mt-3 text-gray-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Every solution pairs clean UI/UX design with scalable backend architecture so growing businesses can launch faster and scale with confidence.
                </p>
              </div>

              {/* Image Column */}
              <div className="flex justify-center lg:justify-end">
                <div className="rounded-2xl border border-white/15 shadow-2xl overflow-hidden max-w-[520px] w-full">
                  <Image
                    src="/assets/images/service/uiux-responsive-devices.png"
                    alt="Portfolio web and mobile showcase"
                    width={520}
                    height={340}
                    priority
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TABS + PROJECTS ── */}
      <section className="pt-6 pb-14 lg:pt-8 lg:pb-16 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
        {/* Dynamic Tab Pills */}
        <ul className="flex flex-col md:flex-row md:flex-wrap justify-center items-stretch md:items-center gap-3 md:gap-4 mb-8 mt-0 mx-0 list-none p-0">
          {categories.map((tab) => (
            <li key={tab.id} className="w-full md:w-auto">
              <button
                onClick={() => handleTabChange(tab.id)}
                className={[
                  "w-full md:w-auto px-8 py-3 rounded-full font-semibold transition-colors duration-200 text-white border border-[#B30D29]",
                  activeTab === tab.id
                    ? "bg-[#B30D29] text-white shadow-lg shadow-red-900/30"
                    : "bg-transparent hover:bg-[#B30D29] hover:text-white",
                ].join(" ")}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Project Cards */}
        <div id="portfolio-projects-section">
          {loading ? (
            // Skeleton cards that match the real PortfolioCard layout —
            // prevents layout shift (CLS) when real data loads in.
            <div aria-busy="true" aria-label="Loading projects">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="bg-[#212529] rounded-2xl mb-8 overflow-hidden p-4 min-h-[380px] animate-pulse"
                >
                  <div className="flex flex-wrap items-center">
                    {/* image placeholder */}
                    <div className="w-full md:w-1/3 p-3">
                      <div className="w-full h-[200px] rounded bg-[#2e3338]" />
                    </div>
                    {/* text placeholders */}
                    <div className="w-full md:w-2/3 p-3 space-y-4">
                      <div className="h-6 w-1/3 rounded bg-[#2e3338]" />
                      <div className="h-8 w-2/3 rounded bg-[#2e3338]" />
                      <div className="h-4 w-full rounded bg-[#2e3338]" />
                      <div className="h-4 w-5/6 rounded bg-[#2e3338]" />
                      <div className="h-4 w-4/6 rounded bg-[#2e3338]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : loadError ? (
            <p className="text-center text-gray-400 py-16 text-lg">
              {loadError}
            </p>
          ) : filtered.length === 0 ? (
            <p className="text-center text-gray-400 py-16 text-lg">
              No projects in this category yet.
            </p>
          ) : (
            <>
              {paginatedProjects.map((item, i) => {
                const itemIndex = startIndex + i + 1;
                return (
                  <PortfolioCard
                    key={item.id || i}
                    num={item.num || String(itemIndex).padStart(2, "0")}
                    title={item.title}
                    category={item.category}
                    img={item.img}
                    text={item.text}
                    href={item.href || `/portfolio/${item.slug || item.id}`}
                    projectUrl={item.projectUrl}
                    prefetchDocuments={prefetchDocuments}
                  />
                );
              })}

              {/* Pagination Controls */}
              <div className="mt-8">
                <Pagination
                  currentPage={safeCurrentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  variant="dark"
                  perPage={perPage}
                  perPageOptions={PORTFOLIO_PAGE_SIZE_OPTIONS}
                  onPerPageChange={handlePerPageChange}
                />
              </div>
            </>
          )}
        </div>
        </div>
      </section>

      {/* ── TECH LOGO AUTO-SCROLL ── */}
      <div className="py-10 lg:py-12 overflow-hidden">
        <div className="flex gap-8 animate-[slide_4s_linear_infinite]">
          {techLogos.map((n, i) => (
            <div key={i} className="shrink-0">
              <Image
                src={`/assets/images/icon/tech${n}.png`}
                alt={`tech${n}`}
                width={80}
                height={50}
                className="object-contain"
                style={{ height: "50px", width: "auto" }}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
