"use client";

import { imageUrl } from "@/lib/image-url";
import { useCallback, useEffect, useState } from "react";
import { useAdminListSearch } from "@/hooks/useAdminListSearch";
import Image from "@/components/SiteImage";
import dynamic from "next/dynamic";
import { ensureFormattedBlogHtml, hasMeaningfulBlogContent } from "@/lib/blogContent";
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Image as ImageIcon,
  Upload,
  Globe,
  Check,
  X,
  FileText,
  Star,
  ExternalLink,
  Layers,
  Eye,
  Sliders,
  CheckSquare
} from "lucide-react";
import Pagination from "@/components/Pagination";

const BlogRichEditor = dynamic(() => import("@/components/admin/BlogRichEditor"), {
  ssr: false,
  loading: () => <div role="status" className="text-sm text-gray-400">Loading editor...</div>,
});

export default function AdminPortfolioPage() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const query = useAdminListSearch(searchTerm, setPage);
  const [totalPages, setTotalPages] = useState(1);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [activeTab, setActiveTab] = useState("content"); // content, overview, deliverables, media, seo
  const [editingProject, setEditingProject] = useState(null);
  const [isSlugManual, setIsSlugManual] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const defaultDeliverables = [
    {
      id: 1,
      number: "01",
      title: "UI UX Design",
      description: "We take pride in building lasting partnerships through quality work, timely delivery, and transparent communication.",
      image: "/assets/images/protfolio/protfolio1.png"
    },
    {
      id: 2,
      number: "02",
      title: "Web Development",
      description: "We take pride in building lasting partnerships through quality work, timely delivery, and transparent communication.",
      image: "/assets/images/hero/mind-reset.png"
    },
    {
      id: 3,
      number: "03",
      title: "Search Engine Optimization",
      description: "We take pride in building lasting partnerships through quality work, timely delivery, and transparent communication.",
      image: "/assets/images/protfolio/protfolio3.png"
    }
  ];

  // Form State
  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "Website",
    customCategory: "",
    short_description: "",
    full_description: "",
    image: "",
    image_alt: "",
    hero_image: "",
    client_name: "",
    client_location: "Arabic",
    industry: "Health & Wellness",
    development_time: "2 Month",
    target_audience: "individuals seeking greater clarity, emotional balance, and a deeper understanding of their inner experience.",
    deliverables: defaultDeliverables,
    technologies: "HTML5, CSS3, Figma, Laravel, Swift, Flutter, Python, Next.js, WordPress",
    gallery: "/assets/images/hero/mind-reset.png, /assets/images/protfolio/protfolio1.png, /assets/images/protfolio/protfolio2.png, /assets/images/protfolio/protfolio3.png",
    project_url: "",
    status: "published",
    featured: false,
    display_order: 0,
    // SEO
    seo_title: "",
    seo_description: "",
    seo_keywords: "",
    robots: "index, follow",
    canonical_url: ""
  });

  const parseJsonField = (val, defaultVal) => {
    if (!val) return defaultVal;
    if (typeof val === "object") return val;
    try {
      return JSON.parse(val);
    } catch {
      return defaultVal;
    }
  };

  const fetchProjects = async (signal) => {
    const abortSignal = signal instanceof AbortSignal ? signal : undefined;
    setLoading(true);
    try {
      const searchParams = new URLSearchParams({
        page: page.toString(),
        limit: "10",
        search: query,
        category: selectedCategory,
        status: selectedStatus,
      });

      const res = await fetch(`/api/admin/portfolio?${searchParams.toString()}`, abortSignal ? { signal: abortSignal } : undefined);
      if (!res.ok) throw new Error("Failed to load portfolio items.");
      const data = await res.json();

      setProjects(data.data || []);
      setTotalPages(data.pagination?.totalPages || 1);
      if (data.categories) setCategories(data.categories);
    } catch (err) {
      if (err?.name === "AbortError") return;
      console.error(err);
      setError("Could not load portfolio items. Please verify admin access.");
    } finally {
      if (!abortSignal?.aborted) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchProjects(controller.signal);
    return () => controller.abort();
  }, [page, selectedCategory, selectedStatus, query]);

  const handleTitleChange = (e) => {
    const title = e.target.value;
    setForm((prev) => {
      const updated = { ...prev, title };
      if (!isSlugManual) {
        updated.slug = title
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-");
      }
      return updated;
    });
  };

  const handleSlugChange = (e) => {
    setIsSlugManual(true);
    setForm((prev) => ({
      ...prev,
      slug: e.target.value
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, "")
        .replace(/-+/g, "-")
    }));
  };

  const openCreateModal = () => {
    setEditingProject(null);
    setIsSlugManual(false);
    setActiveTab("content");
    setForm({
      title: "",
      slug: "",
      category: "Website",
      customCategory: "",
      short_description: "",
      full_description: "",
      image: "/assets/images/protfolio/protfolio1.png",
      image_alt: "",
      hero_image: "",
      client_name: "",
      client_location: "Arabic",
      industry: "Health & Wellness",
      development_time: "2 Month",
      target_audience: "individuals seeking greater clarity, emotional balance, and a deeper understanding of their inner experience.",
      deliverables: defaultDeliverables,
      technologies: "HTML5, CSS3, Figma, Laravel, Swift, Flutter, Python, Next.js, WordPress",
      gallery: "/assets/images/hero/mind-reset.png, /assets/images/protfolio/protfolio1.png, /assets/images/protfolio/protfolio2.png, /assets/images/protfolio/protfolio3.png",
      project_url: "",
      status: "published",
      featured: false,
      display_order: 0,
      seo_title: "",
      seo_description: "",
      seo_keywords: "",
      robots: "index, follow",
      canonical_url: ""
    });
    setShowModal(true);
  };

  const openEditModal = (project) => {
    setEditingProject(project);
    setIsSlugManual(true);
    setActiveTab("content");

    const parsedDelivs = parseJsonField(project.deliverables, defaultDeliverables);
    const parsedTech = parseJsonField(project.technologies, ["HTML5", "CSS3", "Figma", "Laravel"]);
    const parsedGal = parseJsonField(project.gallery, []);

    const techString = Array.isArray(parsedTech) ? parsedTech.join(", ") : String(parsedTech || "");
    const galString = Array.isArray(parsedGal) ? parsedGal.join(", ") : String(parsedGal || "");

    setForm({
      title: project.title || "",
      slug: project.slug || "",
      category: project.category || "Website",
      customCategory: "",
      short_description: project.short_description || "",
      full_description: project.full_description || "",
      image: project.image || "/assets/images/protfolio/protfolio1.png",
      image_alt: project.image_alt || project.title || "",
      hero_image: project.hero_image || project.image || "",
      client_name: project.client_name || "",
      client_location: project.client_location || "Arabic",
      industry: project.industry || project.category || "Health & Wellness",
      development_time: project.development_time || "2 Month",
      target_audience: project.target_audience || "",
      deliverables: parsedDelivs,
      technologies: techString,
      gallery: galString,
      project_url: project.project_url || "",
      status: project.status || "published",
      featured: Boolean(project.featured),
      display_order: project.display_order || 0,
      seo_title: project.seo_title || project.title || "",
      seo_description: project.seo_description || project.short_description || "",
      seo_keywords: project.seo_keywords || project.category || "",
      robots: project.robots || "index, follow",
      canonical_url: project.canonical_url || ""
    });
    setShowModal(true);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/portfolio/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Image upload failed.");

      setForm((prev) => ({
        ...prev,
        image: data.url,
        hero_image: prev.hero_image || data.url,
        image_alt: prev.image_alt || prev.title
      }));
      setSuccessMessage("Portfolio image uploaded successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to upload image.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFullDescriptionChange = useCallback((nextHtml) => {
    setForm((prev) =>
      prev.full_description === nextHtml ? prev : { ...prev, full_description: nextHtml }
    );
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const categoryToSave = form.category === "Other" && form.customCategory.trim()
      ? form.customCategory.trim()
      : form.category;

    const imageToSave = form.image.trim() || "/assets/images/protfolio/protfolio1.png";

    // Convert comma-separated strings to array
    const techArray = form.technologies
      ? form.technologies.split(",").map(t => t.trim()).filter(Boolean)
      : [];

    const galleryArray = form.gallery
      ? form.gallery.split(",").map(g => g.trim()).filter(Boolean)
      : [];

    const formattedFullDescription = hasMeaningfulBlogContent(form.full_description)
      ? ensureFormattedBlogHtml(form.full_description || "")
      : (form.short_description || form.title);

    const payload = {
      ...form,
      image: imageToSave,
      category: categoryToSave,
      technologies: techArray,
      gallery: galleryArray,
      full_description: formattedFullDescription
    };

    try {
      const url = editingProject
        ? `/api/admin/portfolio/${editingProject.id}`
        : "/api/admin/portfolio";
      const method = editingProject ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save portfolio project.");

      setShowModal(false);
      setSuccessMessage(
        editingProject ? "Portfolio project updated successfully!" : "Portfolio project created successfully!"
      );
      setTimeout(() => setSuccessMessage(""), 3500);
      fetchProjects();
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to save project.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!projectToDelete) return;
    try {
      const res = await fetch(`/api/admin/portfolio/${projectToDelete.id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete portfolio project.");

      setShowDeleteModal(false);
      setProjectToDelete(null);
      setSuccessMessage("Project deleted successfully.");
      setTimeout(() => setSuccessMessage(""), 3000);
      fetchProjects();
    } catch (err) {
      console.error(err);
      setError("Failed to delete project.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Portfolio Management</h1>
          <p className="text-gray-400 text-sm mt-1">
            Manage projects, dynamic case study sections, status, and SEO friendly slug URLs
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-3 rounded-xl transition shadow-lg shadow-red-900/20"
        >
          <Plus className="w-5 h-5" />
          Add Portfolio Project
        </button>
      </div>

      {/* Notifications */}
      {successMessage && (
        <div className="bg-emerald-950/60 border border-emerald-800 text-emerald-400 text-sm px-4 py-3 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>{successMessage}</span>
          </div>
          <button onClick={() => setSuccessMessage("")} className="text-emerald-400 hover:text-emerald-200">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {error && (
        <div className="bg-red-950/60 border border-red-800 text-red-400 text-sm px-4 py-3 rounded-xl flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError("")} className="text-red-400 hover:text-red-200">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search & Filters */}
      <div className="bg-[#161618] border border-gray-800 rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-900/80 border border-gray-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
          />
        </div>

        {/* Category & Status Filter */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <select
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setPage(1);
            }}
            className="bg-zinc-900/80 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
          >
            <option value="">All Categories</option>
            {categories.map((cat, i) => (
              <option key={i} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setPage(1);
            }}
            className="bg-zinc-900/80 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
          >
            <option value="">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-[#161618] border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
        {loading ? (
          <div className="p-12 text-center text-gray-400">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-red-600 border-t-transparent mb-3"></div>
            <p className="text-sm">Loading portfolio database...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <Layers className="w-12 h-12 mx-auto text-gray-600 mb-3" />
            <p className="text-lg font-semibold text-white">No portfolio projects found</p>
            <p className="text-sm text-gray-500 mt-1">
              Create your first project or adjust your search filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-800 text-xs font-semibold text-gray-400 uppercase bg-zinc-900/40">
                  <th className="p-4">Project</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Client & Industry</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60 text-sm">
                {projects.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-800/30 transition">
                    {/* Project Title & Image */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 relative rounded-lg overflow-hidden bg-zinc-800 shrink-0 border border-gray-800">
                          {item.image ? (
                            <Image
                              src={item.image}
                              alt={item.title}
                              width={48}
                              height={48}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <ImageIcon className="w-5 h-5 text-gray-600 m-auto" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white line-clamp-1">{item.title}</span>
                            {Boolean(item.featured) && (
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                            )}
                          </div>
                          <span className="text-xs text-red-400 font-mono">/portfolio/{item.slug}</span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="p-4">
                      <span className="inline-block px-3 py-1 bg-zinc-800 border border-gray-700 text-gray-300 rounded-full text-xs font-medium">
                        {item.category}
                      </span>
                    </td>

                    {/* Client & Industry */}
                    <td className="p-4 text-gray-400 text-xs">
                      <div className="font-medium text-gray-200">{item.client_name || "Smart Brain Academy"}</div>
                      <div className="text-gray-500 mt-0.5">{item.industry || item.category}</div>
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                          item.status === "published"
                            ? "bg-emerald-950/60 border border-emerald-800 text-emerald-400"
                            : "bg-amber-950/60 border border-amber-800 text-amber-400"
                        }`}
                      >
                        {item.status === "published" ? "Published" : "Draft"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <a
                          href={`/portfolio/${item.slug || item.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-gray-400 hover:text-white hover:bg-zinc-800 rounded-lg transition"
                          title="Preview dynamic case study"
                        >
                          <Eye className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => openEditModal(item)}
                          className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-950/30 rounded-lg transition"
                          title="Edit project"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setProjectToDelete(item);
                            setShowDeleteModal(true);
                          }}
                          className="p-2 text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded-lg transition"
                          title="Delete project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!loading && projects.length > 0 && (
          <div className="p-4 border-t border-gray-800 flex justify-end">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={(p) => setPage(p)}
            />
          </div>
        )}
      </div>

      {/* CREATE / EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-[#161618] border border-gray-800 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-800 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">
                  {editingProject ? "Edit Portfolio Project" : "Add Portfolio Project"}
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  Configure case study page content, overview statistics, deliverables, and SEO slug.
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-white p-2 rounded-xl hover:bg-zinc-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Tabs Header */}
            <div className="flex border-b border-gray-800 bg-zinc-900/40 px-6 gap-4 overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveTab("content")}
                className={`py-3 text-xs md:text-sm font-semibold border-b-2 flex items-center gap-2 transition whitespace-nowrap ${
                  activeTab === "content"
                    ? "border-red-600 text-red-500"
                    : "border-transparent text-gray-400 hover:text-white"
                }`}
              >
                <FileText className="w-4 h-4" />
                Basic Info
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={`py-3 text-xs md:text-sm font-semibold border-b-2 flex items-center gap-2 transition whitespace-nowrap ${
                  activeTab === "overview"
                    ? "border-red-600 text-red-500"
                    : "border-transparent text-gray-400 hover:text-white"
                }`}
              >
                <Sliders className="w-4 h-4" />
                Overview Stats
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("deliverables")}
                className={`py-3 text-xs md:text-sm font-semibold border-b-2 flex items-center gap-2 transition whitespace-nowrap ${
                  activeTab === "deliverables"
                    ? "border-red-600 text-red-500"
                    : "border-transparent text-gray-400 hover:text-white"
                }`}
              >
                <CheckSquare className="w-4 h-4" />
                Deliverables Timeline
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("media")}
                className={`py-3 text-xs md:text-sm font-semibold border-b-2 flex items-center gap-2 transition whitespace-nowrap ${
                  activeTab === "media"
                    ? "border-red-600 text-red-500"
                    : "border-transparent text-gray-400 hover:text-white"
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                Media & Tech
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("seo")}
                className={`py-3 text-xs md:text-sm font-semibold border-b-2 flex items-center gap-2 transition whitespace-nowrap ${
                  activeTab === "seo"
                    ? "border-red-600 text-red-500"
                    : "border-transparent text-gray-400 hover:text-white"
                }`}
              >
                <Globe className="w-4 h-4" />
                SEO Metadata
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* TAB 1: Content & Details */}
              {activeTab === "content" && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Title */}
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1">
                        Project Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.title}
                        onChange={handleTitleChange}
                        placeholder="e.g. Mind Reset Website"
                        className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                      />
                    </div>

                    {/* Slug */}
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1">
                        URL Slug (SEO friendly) *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.slug}
                        onChange={handleSlugChange}
                        placeholder="e.g. mind-reset-website"
                        className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600 font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* Category */}
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1">
                        Category *
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                      >
                        <option value="Website">Website</option>
                        <option value="Applications">Applications</option>
                        <option value="Digital Marketing">Digital Marketing</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                        <option value="Other">Custom Category...</option>
                      </select>
                    </div>

                    {/* Custom Category input */}
                    {form.category === "Other" && (
                      <div>
                        <label className="block text-xs font-medium text-gray-300 mb-1">
                          Specify Custom Category *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.customCategory}
                          onChange={(e) => setForm({ ...form, customCategory: e.target.value })}
                          placeholder="e.g. Cloud Architecture"
                          className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                        />
                      </div>
                    )}

                    {/* Status */}
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1">
                        Status *
                      </label>
                      <select
                        value={form.status}
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                        className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                      >
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>

                    {/* Display Order */}
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1">
                        Display Order
                      </label>
                      <input
                        type="number"
                        value={form.display_order}
                        onChange={(e) => setForm({ ...form, display_order: e.target.value })}
                        placeholder="0"
                        className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                      />
                    </div>
                  </div>

                  {/* Short Description */}
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">
                      Short Description / Case Study Subtitle
                    </label>
                    <textarea
                      rows={3}
                      value={form.short_description}
                      onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                      placeholder="Brief overview displayed in hero section and portfolio card..."
                      className="w-full bg-zinc-900 border border-gray-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-red-600"
                    />
                  </div>

                  {/* Full Description */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <label className="block text-xs font-medium text-gray-300">
                        Full Overview Description (Visual Editor or Plain Text / HTML)
                      </label>
                      <span className="text-[11px] text-gray-500">
                        Visual aur HTML tags dono modes me likh ya paste kar sakte hain
                      </span>
                    </div>
                    <BlogRichEditor
                      value={form.full_description}
                      onChange={handleFullDescriptionChange}
                      editorKey={editingProject ? String(editingProject.id) : "new"}
                      uploadEndpoint="/api/admin/portfolio/upload"
                      defaultImageAlt="Project image"
                      placeholder="Write or paste full project overview without HTML tags (or switch to HTML for tags)..."
                    />
                  </div>

                  {/* Featured Toggle */}
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="featured-toggle"
                      checked={form.featured}
                      onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                      className="w-4 h-4 rounded border-gray-700 bg-zinc-900 text-red-600 focus:ring-red-600"
                    />
                    <label htmlFor="featured-toggle" className="text-sm text-gray-300 cursor-pointer">
                      Mark as Featured Project
                    </label>
                  </div>
                </div>
              )}

              {/* TAB 2: Case Study Overview Stats */}
              {activeTab === "overview" && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1">
                        Client Name
                      </label>
                      <input
                        type="text"
                        value={form.client_name}
                        onChange={(e) => setForm({ ...form, client_name: e.target.value })}
                        placeholder="e.g. Smart Brain Academy"
                        className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1">
                        Client Location
                      </label>
                      <input
                        type="text"
                        value={form.client_location}
                        onChange={(e) => setForm({ ...form, client_location: e.target.value })}
                        placeholder="e.g. Arabic / United States"
                        className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1">
                        Industry
                      </label>
                      <input
                        type="text"
                        value={form.industry}
                        onChange={(e) => setForm({ ...form, industry: e.target.value })}
                        placeholder="e.g. Health & Wellness"
                        className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1">
                        Development Time
                      </label>
                      <input
                        type="text"
                        value={form.development_time}
                        onChange={(e) => setForm({ ...form, development_time: e.target.value })}
                        placeholder="e.g. 2 Month"
                        className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">
                      Target Audience
                    </label>
                    <textarea
                      rows={3}
                      value={form.target_audience}
                      onChange={(e) => setForm({ ...form, target_audience: e.target.value })}
                      placeholder="e.g. individuals seeking greater clarity, emotional balance, and a deeper understanding of their inner experience."
                      className="w-full bg-zinc-900 border border-gray-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">
                      Project Demo URL
                    </label>
                    <input
                      type="url"
                      value={form.project_url}
                      onChange={(e) => setForm({ ...form, project_url: e.target.value })}
                      placeholder="https://example.com"
                      className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                    />
                  </div>
                </div>
              )}

              {/* TAB 3: Deliverables Builder */}
              {activeTab === "deliverables" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-white">What We Delivered Steps</h3>
                      <p className="text-xs text-gray-400">Configure the numbered deliverables timeline for the case study.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const newDeliv = {
                          id: Date.now(),
                          number: String(form.deliverables.length + 1).padStart(2, "0"),
                          title: "New Deliverable",
                          description: "Description of the delivered feature...",
                          image: form.image || "/assets/images/protfolio/protfolio1.png"
                        };
                        setForm({ ...form, deliverables: [...form.deliverables, newDeliv] });
                      }}
                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Deliverable
                    </button>
                  </div>

                  {form.deliverables.map((deliv, index) => (
                    <div key={deliv.id || index} className="p-4 bg-zinc-900 border border-gray-800 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-red-500">Step {deliv.number || (index + 1)}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = form.deliverables.filter((_, i) => i !== index);
                            setForm({ ...form, deliverables: updated });
                          }}
                          className="text-gray-400 hover:text-red-400 text-xs flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[11px] text-gray-400 mb-1">Step No.</label>
                          <input
                            type="text"
                            value={deliv.number || ""}
                            onChange={(e) => {
                              const updated = [...form.deliverables];
                              updated[index].number = e.target.value;
                              setForm({ ...form, deliverables: updated });
                            }}
                            placeholder="01"
                            className="w-full bg-zinc-950 border border-gray-800 rounded-lg px-3 py-1.5 text-xs text-white"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-[11px] text-gray-400 mb-1">Deliverable Title</label>
                          <input
                            type="text"
                            value={deliv.title || ""}
                            onChange={(e) => {
                              const updated = [...form.deliverables];
                              updated[index].title = e.target.value;
                              setForm({ ...form, deliverables: updated });
                            }}
                            placeholder="e.g. UI UX Design"
                            className="w-full bg-zinc-950 border border-gray-800 rounded-lg px-3 py-1.5 text-xs text-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] text-gray-400 mb-1">Description</label>
                        <textarea
                          rows={2}
                          value={deliv.description || ""}
                          onChange={(e) => {
                            const updated = [...form.deliverables];
                            updated[index].description = e.target.value;
                            setForm({ ...form, deliverables: updated });
                          }}
                          placeholder="Detailed description of what was delivered..."
                          className="w-full bg-zinc-950 border border-gray-800 rounded-lg p-2 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-gray-400 mb-1">Preview Image Path</label>
                        <input
                          type="text"
                          value={deliv.image || ""}
                          onChange={(e) => {
                            const updated = [...form.deliverables];
                            updated[index].image = e.target.value;
                            setForm({ ...form, deliverables: updated });
                          }}
                          placeholder="/assets/images/protfolio/protfolio1.png"
                          className="w-full bg-zinc-950 border border-gray-800 rounded-lg px-3 py-1.5 text-xs text-white font-mono"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 4: Media & Technologies */}
              {activeTab === "media" && (
                <div className="space-y-5">
                  {/* Image Upload Box */}
                  <div className="bg-zinc-900/60 border border-gray-800 rounded-2xl p-5 space-y-4">
                    <label className="block text-xs font-medium text-gray-300">
                      Featured Project Image *
                    </label>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      {/* Image Preview */}
                      <div className="w-32 h-24 relative rounded-xl overflow-hidden bg-zinc-800 border border-gray-700 shrink-0 flex items-center justify-center">
                        {form.image ? (
                          <img
                            src={imageUrl(form.image)}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="w-8 h-8 text-gray-600" />
                        )}
                      </div>

                      {/* File Upload Button */}
                      <div className="flex-1 space-y-2 w-full">
                        <label className="inline-flex items-center gap-2 bg-red-600/90 hover:bg-red-600 text-white text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer transition">
                          <Upload className="w-4 h-4" />
                          {isUploading ? "Uploading..." : "Upload New Image"}
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            disabled={isUploading}
                            className="hidden"
                          />
                        </label>

                        <p className="text-xs text-gray-500">
                          Or enter direct image path below:
                        </p>

                        <input
                          type="text"
                          required
                          value={form.image}
                          onChange={(e) => setForm({ ...form, image: e.target.value })}
                          placeholder="/assets/images/..."
                          className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-red-600 font-mono"
                        />
                      </div>
                    </div>

                    {/* Hero Image */}
                    <div>
                      <label className="block text-xs font-medium text-gray-400 mb-1">
                        Hero Laptop Image Path (Defaults to featured image if empty)
                      </label>
                      <input
                        type="text"
                        value={form.hero_image}
                        onChange={(e) => setForm({ ...form, hero_image: e.target.value })}
                        placeholder="/assets/images/hero/mind-reset.png"
                        className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-red-600 font-mono"
                      />
                    </div>
                  </div>

                  {/* Technologies */}
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">
                      Technologies Used (Comma-separated)
                    </label>
                    <input
                      type="text"
                      value={form.technologies}
                      onChange={(e) => setForm({ ...form, technologies: e.target.value })}
                      placeholder="HTML5, CSS3, Figma, Laravel, Swift, Flutter, Python, Next.js"
                      className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                    />
                  </div>

                  {/* Gallery */}
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">
                      Gallery Images (Comma-separated paths)
                    </label>
                    <textarea
                      rows={3}
                      value={form.gallery}
                      onChange={(e) => setForm({ ...form, gallery: e.target.value })}
                      placeholder="/assets/images/hero/mind-reset.png, /assets/images/protfolio/protfolio1.png"
                      className="w-full bg-zinc-900 border border-gray-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-red-600 font-mono"
                    />
                  </div>
                </div>
              )}

              {/* TAB 5: SEO Metadata */}
              {activeTab === "seo" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">
                      SEO Title
                    </label>
                    <input
                      type="text"
                      value={form.seo_title}
                      onChange={(e) => setForm({ ...form, seo_title: e.target.value })}
                      placeholder="Title tag for search engine results"
                      className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1">
                      SEO Meta Description
                    </label>
                    <textarea
                      rows={3}
                      value={form.seo_description}
                      onChange={(e) => setForm({ ...form, seo_description: e.target.value })}
                      placeholder="Search snippet summary..."
                      className="w-full bg-zinc-900 border border-gray-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-red-600"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1">
                        SEO Keywords
                      </label>
                      <input
                        type="text"
                        value={form.seo_keywords}
                        onChange={(e) => setForm({ ...form, seo_keywords: e.target.value })}
                        placeholder="e.g. Website, Next.js, UI/UX"
                        className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-300 mb-1">
                        Robots Directives
                      </label>
                      <input
                        type="text"
                        value={form.robots}
                        onChange={(e) => setForm({ ...form, robots: e.target.value })}
                        placeholder="index, follow"
                        className="w-full bg-zinc-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-red-600"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Footer Controls */}
              <div className="pt-4 border-t border-gray-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-gray-700 text-gray-300 hover:text-white hover:bg-zinc-800 text-sm font-medium transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition shadow-lg shadow-red-900/20 flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Saving...</span>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span>{editingProject ? "Update Project" : "Create Project"}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && projectToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#161618] border border-gray-800 rounded-3xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white">Delete Portfolio Project?</h3>
            <p className="text-sm text-gray-400">
              Are you sure you want to delete{" "}
              <span className="text-white font-semibold">"{projectToDelete.title}"</span>? This
              action cannot be undone.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-xl border border-gray-700 text-gray-300 text-sm hover:bg-zinc-800 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
