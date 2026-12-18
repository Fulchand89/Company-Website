"use client";

import { imageBackground } from "@/lib/image-url";
import Image from "@/components/SiteImage";
import Link, { useLinkStatus } from "next/link";
import Script from "next/script";
import { useState, useEffect } from "react";
import { BlogSkeleton } from "@/components/Skeleton";
import Pagination from "@/components/Pagination";

function ReadMoreLabel() {
  const { pending } = useLinkStatus();
  return pending ? <span role="status">Loading…</span> : "Read More →";
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedTag, setSelectedTag] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categories, setCategories] = useState([
    { name: "All Posts", slug: "" }
  ]);

  // Handle pagination page change and sync URL query
  const handlePageChange = (newPage) => {
    setPage(newPage);
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      params.set("page", newPage);
      const newUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.pushState({ path: newUrl }, "", newUrl);
    }
  };

  useEffect(() => {
    function restoreFilters() {
      const params = new URLSearchParams(window.location.search);
      const pageNumber = Number(params.get("page"));
      setPage(Number.isSafeInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1);
      setSelectedCategory(params.get("category") || "");
      setSelectedTag(params.get("tag") || "");
    }

    restoreFilters();
    window.addEventListener("popstate", restoreFilters);
    return () => window.removeEventListener("popstate", restoreFilters);
  }, []);

  useEffect(() => {
    if (page === null) return;
    const controller = new AbortController();
    async function fetchBlogs() {
      setLoading(true);
      try {
        let queryParams = `page=${page}&limit=3`;
        if (selectedCategory) {
          queryParams += `&category=${encodeURIComponent(selectedCategory)}`;
        }
        if (selectedTag) {
          queryParams += `&tag=${encodeURIComponent(selectedTag)}`;
        }

        const res = await fetch(`/api/blog?${queryParams}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (res.ok) {
          const data = await res.json();
          if (data.data) {
            setBlogs(data.data);
            setTotalPages(data.pagination?.totalPages || 1);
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
  }, [page, selectedCategory, selectedTag]);

  const handleCategoryClick = (catName) => {
    const isAll = !catName || catName === "All Posts";
    setSelectedCategory(isAll ? "" : catName);
    setSelectedTag("");
    setPage(1);
    if (typeof window !== "undefined") {
      const newUrl = !isAll
        ? `${window.location.pathname}?category=${encodeURIComponent(catName)}`
        : window.location.pathname;
      window.history.pushState({ path: newUrl }, "", newUrl);
    }
  };

  const displayList = blogs || [];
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
        <div style={{ backgroundImage: imageBackground("/assets/images/blog/blog-bg.webp") }} className="hero-content w-full min-h-[400px] lg:min-h-[440px] flex items-center justify-center text-white bg-center bg-cover bg-no-repeat px-6 lg:px-10 pt-28 pb-16">
          <div className="text-center text-white max-w-7xl mx-auto w-full">
            <h1 className="font-bold text-4xl md:text-5xl">Our Blog</h1>
            <p className="text-xl mt-2">Insights, ideas, and stories from our team.</p>
          </div>
        </div>
      </section>

      <section className="relative w-full bg-white py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
        {/* Active Filter Banner */}
        {(selectedCategory || selectedTag) && (
          <div className="mb-6 p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
            <span className="text-slate-800 text-sm font-medium">
              Showing posts {selectedCategory ? `in category: ` : `tagged with: `}
              <span className="text-[#dc3545] font-semibold">
                {selectedCategory ? selectedCategory : `#${selectedTag}`}
              </span>
            </span>
            <button
              onClick={() => {
                setSelectedCategory("");
                setSelectedTag("");
                setPage(1);
                if (typeof window !== "undefined") {
                  window.history.pushState({ path: window.location.pathname }, "", window.location.pathname);
                }
              }}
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

        {/* Dynamic Category Filter Pills */}
        <div className="flex flex-col md:flex-row md:flex-wrap justify-center items-center gap-3 md:gap-4 mb-10">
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

        <div className="space-y-8">
          {loading ? (
            <div className="min-h-[300px]">
              <BlogSkeleton count={3} />
            </div>
          ) : displayList.length === 0 ? (
            <div className="min-h-[300px] flex items-center justify-center">
              <p className="w-full text-center text-gray-400 py-10">No blog posts found.</p>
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

          <div className="pt-6  border-t border-gray-100">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              variant="light"
            />
          </div>
        </div>
        </div>
      </section>
    </>
  );
}
