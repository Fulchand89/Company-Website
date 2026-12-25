"use client";

import { imageBackground } from "@/lib/image-url";
import Image from "@/components/SiteImage";
import Link, { useLinkStatus } from "next/link";
import Script from "next/script";
import { useState, useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { BlogSkeleton } from "@/components/Skeleton";
import Pagination from "@/components/Pagination";

const BLOG_PAGE_SIZE_OPTIONS = [
  { value: "3", label: "3" },
  { value: "6", label: "6" },
  { value: "9", label: "9" },
  { value: "12", label: "12" },
  { value: "all", label: "All" },
];

const VALID_LIMIT_VALUES = new Set(BLOG_PAGE_SIZE_OPTIONS.map((opt) => opt.value));

function ReadMoreLabel() {
  const { pending } = useLinkStatus();
  return pending ? <span role="status">Loading…</span> : "Read More →";
}

function buildBlogUrl(nextState) {
  if (typeof window === "undefined") return "";
  const params = new URLSearchParams();
  if (nextState.page && nextState.page > 1 && nextState.perPage !== "all") {
    params.set("page", String(nextState.page));
  }
  if (nextState.perPage && nextState.perPage !== "3") {
    params.set("limit", nextState.perPage);
  }
  if (nextState.category) {
    params.set("category", nextState.category);
  }
  if (nextState.tag) {
    params.set("tag", nextState.tag);
  }
  if (nextState.search) {
    params.set("search", nextState.search);
  }
  const qs = params.toString();
  return qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(null);
  const [perPage, setPerPage] = useState("3");
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [selectedTag, setSelectedTag] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [categories, setCategories] = useState([
    { name: "All Posts", slug: "" }
  ]);
  const searchDebounceRef = useRef(null);

  const syncUrl = (nextState) => {
    if (typeof window === "undefined") return;
    const newUrl = buildBlogUrl(nextState);
    if (newUrl) {
      window.history.pushState({ path: newUrl }, "", newUrl);
    }
  };

  // Handle pagination page change and sync URL query
  const handlePageChange = (newPage) => {
    setPage(newPage);
    syncUrl({
      page: newPage,
      perPage,
      category: selectedCategory,
      tag: selectedTag,
      search: searchQuery,
    });
  };

  const handlePerPageChange = (nextLimit) => {
    const validLimit = VALID_LIMIT_VALUES.has(nextLimit) ? nextLimit : "3";
    setPerPage(validLimit);
    setPage(1);
    syncUrl({
      page: 1,
      perPage: validLimit,
      category: selectedCategory,
      tag: selectedTag,
      search: searchQuery,
    });
  };

  const applySearch = (rawTerm) => {
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
      searchDebounceRef.current = null;
    }
    const trimmed = rawTerm.trim();
    setSearchInput(rawTerm);
    setSearchQuery(trimmed);
    setPage(1);
    syncUrl({
      page: 1,
      perPage,
      category: selectedCategory,
      tag: selectedTag,
      search: trimmed,
    });
  };

  const handleSearchInputChange = (nextVal) => {
    setSearchInput(nextVal);
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
    }
    searchDebounceRef.current = setTimeout(() => {
      const trimmed = nextVal.trim();
      setSearchQuery(trimmed);
      setPage(1);
      syncUrl({
        page: 1,
        perPage,
        category: selectedCategory,
        tag: selectedTag,
        search: trimmed,
      });
    }, 300);
  };

  useEffect(() => {
    function restoreFilters() {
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
      const restoredSearch = (params.get("search") || "").trim();

      setPerPage(restoredLimit);
      setPage(restoredPage);
      setSelectedCategory(params.get("category") || "");
      setSelectedTag(params.get("tag") || "");
      setSearchInput(restoredSearch);
      setSearchQuery(restoredSearch);
    }

    restoreFilters();
    window.addEventListener("popstate", restoreFilters);
    return () => {
      window.removeEventListener("popstate", restoreFilters);
      if (searchDebounceRef.current) {
        clearTimeout(searchDebounceRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (page === null) return;
    const controller = new AbortController();
    async function fetchBlogs() {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: perPage,
        });
        if (selectedCategory) params.set("category", selectedCategory);
        if (selectedTag) params.set("tag", selectedTag);
        if (searchQuery) params.set("search", searchQuery);

        const res = await fetch(`/api/blog?${params.toString()}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (res.ok) {
          const data = await res.json();
          if (data.data) {
            setBlogs(data.data);
            setTotalPages(data.pagination?.totalPages || 1);
            setTotalItems(data.pagination?.total ?? data.data.length);
            if (data.pagination?.page && data.pagination.page !== page) {
              setPage(data.pagination.page);
            }
          }

          if (Array.isArray(data.categories)) {
            const seen = new Set();
            const dynamicCats = [{ name: "All Posts", slug: "" }];
            for (const c of data.categories) {
              const catName = (typeof c === "string" ? c : c?.name || "").trim();
              const normalized = catName.toLowerCase();
              if (!catName || seen.has(normalized)) continue;
              seen.add(normalized);
              dynamicCats.push({
                name: catName,
                slug: normalized.replace(/[^a-z0-9]/g, ""),
              });
            }
            setCategories(dynamicCats);
          }
        }
      } catch (err) {
        if (!controller.signal.aborted) console.error("Failed to fetch blogs:", err);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    fetchBlogs();
    return () => controller.abort();
  }, [page, perPage, selectedCategory, selectedTag, searchQuery]);

  const handleCategoryClick = (catName) => {
    const isAll = !catName || catName === "All Posts";
    const nextCategory = isAll ? "" : catName;
    setSelectedCategory(nextCategory);
    setSelectedTag("");
    setPage(1);
    syncUrl({
      page: 1,
      perPage,
      category: nextCategory,
      tag: "",
      search: searchQuery,
    });
  };

  const handleResetFilters = () => {
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
      searchDebounceRef.current = null;
    }
    setSelectedCategory("");
    setSelectedTag("");
    setSearchInput("");
    setSearchQuery("");
    setPage(1);
    syncUrl({
      page: 1,
      perPage,
      category: "",
      tag: "",
      search: "",
    });
  };

  const displayList = blogs || [];
  const skeletonCount = perPage === "all" ? 6 : Math.min(Number(perPage) || 3, 6);
  const hasActiveFilters = Boolean(selectedCategory || selectedTag || searchQuery);
  // Next's router only prefetches in production. Local Chrome and Edge can prepare
  // the article document as the reader browses the three cards on this page.
  const prefetchDocuments = process.env.NODE_ENV === "development" &&
    typeof HTMLScriptElement !== "undefined" && HTMLScriptElement.supports?.("speculationrules");
  const ArticleLink = prefetchDocuments ? "a" : Link;

  return (
    <>
      {prefetchDocuments && displayList.length > 0 && (
        <Script id="local-blog-articles" type="speculationrules">{JSON.stringify({
          prefetch: [{ where: { selector_matches: "a[data-blog-article]" }, eagerness: "eager" }]
        })}</Script>
      )}
      <section className="hero-section">
        <div
          style={{ backgroundImage: imageBackground("/assets/images/blog/blog-hero-bg.webp") }}
          className="hero-content relative overflow-hidden w-full min-h-[380px] lg:min-h-[430px] flex items-center justify-center text-white bg-[#050609] bg-center bg-cover bg-no-repeat px-6 lg:px-10 pt-28 pb-16 border-b border-white/10"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-[#050609]/65 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,6,9,0.45)_0%,transparent_72%)] pointer-events-none" />
          <div className="relative z-10 text-center text-white max-w-4xl mx-auto w-full">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md text-xs font-medium tracking-[0.14em] uppercase text-slate-200 mb-5 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dc3545] shadow-[0_0_8px_#dc3545]" aria-hidden="true" />
              <span>Insights &amp; Engineering</span>
            </div>
            <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white">
              Our Blog
            </h1>
            <p className="text-base sm:text-lg md:text-xl mt-4 text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Insights, ideas, and stories from our team.
            </p>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#dc3545]/50 to-transparent pointer-events-none" />
        </div>
      </section>

      <section className="relative w-full bg-white py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
        {/* Active Filter Banner */}
        {hasActiveFilters && (
          <div className="mb-6 p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between gap-3">
            <span className="text-slate-800 text-sm font-medium">
              Showing {totalItems} post{totalItems === 1 ? "" : "s"}
              {selectedCategory && (
                <> in category: <span className="text-[#dc3545] font-semibold">{selectedCategory}</span></>
              )}
              {selectedTag && (
                <> tagged with: <span className="text-[#dc3545] font-semibold">#{selectedTag}</span></>
              )}
              {searchQuery && (
                <> matching: <span className="text-[#dc3545] font-semibold">&ldquo;{searchQuery}&rdquo;</span></>
              )}
            </span>
            <button
              onClick={handleResetFilters}
              className="px-3 py-1 text-xs font-semibold text-white bg-slate-600 hover:bg-slate-700 rounded-full transition-colors cursor-pointer border-none"
            >
              ✕
            </button>
          </div>
        )}

        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"> Blog </h2>

          <p className="text-gray-500 text-sm leading-relaxed w-full">
            We take pride in building lasting partnerships through quality work,
            timely delivery, and transparent communication. Our client testimonials
            reflect the trust and satisfaction we strive to achieve in every project.
          </p>
        </div>

        {/* Category Filter Pills & Top Search Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 md:gap-4">
            {categories.map((category) => {
              const isActive =
                (!selectedCategory && category.slug === "") ||
                (selectedCategory && selectedCategory.toLowerCase() === category.name.toLowerCase());
              return (
                <button
                  key={category.name}
                  onClick={() => handleCategoryClick(category.name)}
                  className={`px-6 py-2 rounded-full text-sm font-medium border transition duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#dc3545] text-white border-[#dc3545] shadow-md shadow-red-900/20"
                      : "bg-white text-[#dc3545] border-[#dc3545] hover:bg-red-50"
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              applySearch(searchInput);
            }}
            className="relative w-full sm:max-w-sm lg:w-80 shrink-0"
          >
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              role="searchbox"
              value={searchInput}
              onChange={(e) => handleSearchInputChange(e.target.value)}
              placeholder="Search blogs by title, topic, or tag..."
              aria-label="Search blogs"
              className="w-full pl-10 pr-9 py-2.5 rounded-full text-sm text-gray-900 placeholder:text-gray-400 bg-white border border-gray-300 focus:outline-none focus:border-[#dc3545] focus:ring-2 focus:ring-red-500/15 transition"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => applySearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 p-0.5 cursor-pointer bg-transparent border-none"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </form>
        </div>

        <div className="space-y-8">
          {loading ? (
            <BlogSkeleton count={skeletonCount} />
          ) : displayList.length === 0 ? (
            <div className="min-h-[300px] flex flex-col items-center justify-center gap-3">
              <p className="w-full text-center text-gray-400 py-4">
                {searchQuery ? `No blog posts found matching "${searchQuery}".` : "No blog posts found."}
              </p>
              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="px-5 py-2 rounded-full text-sm font-medium bg-[#dc3545] text-white hover:bg-red-700 transition cursor-pointer border-none"
                >
                  Show All Posts
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[300px]">
              {displayList.map((post, index) => (
                <div key={post.id || index} className="h-full flex flex-col gap-4 bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  {post.img && (
                    <Image
                      src={post.img}
                      alt={post.title}
                      width={400}
                      height={250}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      loading="lazy"
                      className="w-full h-[220px] object-cover"
                    />
                  )}
                  <div className="px-4 pb-4 flex flex-col flex-grow">
                    {/* Category Badge */}
                    <div className="flex flex-wrap gap-1.5 mb-2.5 items-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 border border-slate-300 rounded-[24px] text-[#0f172a] text-xs font-semibold">
                        {post.category}
                      </span>
                    </div>
                    <h6 className="font-semibold text-[#0f172a] text-base leading-snug line-clamp-2">{post.title}</h6>
                    <p className="text-[#6c757d] text-sm mt-2 line-clamp-3">{post.excerpt}</p>
                    <div className="mt-auto pt-3">
                      <ArticleLink
                        href={`/blog/${post.slug || post.id}`}
                        data-blog-article=""
                        prefetch={prefetchDocuments ? undefined : true}
                        className="text-[#dc3545] no-underline text-sm font-medium hover:underline inline-flex items-center gap-1.5"
                      >
                        {prefetchDocuments ? "Read More →" : <ReadMoreLabel />}
                      </ArticleLink>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {page !== null && !loading && totalItems > 0 && (
            <div className="pt-6 border-t border-gray-100">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                variant="light"
                perPage={perPage}
                perPageOptions={BLOG_PAGE_SIZE_OPTIONS}
                onPerPageChange={handlePerPageChange}
              />
            </div>
          )}
        </div>
        </div>
      </section>
    </>
  );
}
