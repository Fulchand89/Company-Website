"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Pagination component
 * Props:
 *   currentPage     – active page number
 *   totalPages      – total number of pages
 *   onPageChange    – callback(newPage)
 *   variant         – "dark" (default, admin panel) | "light" (public pages)
 *   perPage         – optional page size value (e.g. 3 or "all")
 *   perPageOptions  – optional array of { value, label } items for page-size dropdown
 *   onPerPageChange – optional callback(newPerPage); when passed, renders dropdown beside summary
 */
export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  variant = "dark",
  perPage,
  perPageOptions,
  onPerPageChange,
}) {
  const hasPerPageSelector = typeof onPerPageChange === "function" && Array.isArray(perPageOptions) && perPageOptions.length > 0;
  if (totalPages <= 1 && !hasPerPageSelector) return null;

  const isLight = variant === "light";

  const pages = [];
  const maxVisible = 5;
  let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let end = Math.min(totalPages, start + maxVisible - 1);
  start = Math.max(1, end - maxVisible + 1);
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  // ── style tokens ────────────────────────────────────────────────────────────
  const wrapperBorder = isLight ? "border-gray-200"  : "border-zinc-800/70";
  const labelText     = isLight ? "text-gray-500"    : "text-gray-400";
  const labelBold     = isLight ? "text-gray-900"    : "text-white";
  const arrowBase     = isLight
    ? "text-gray-500 hover:bg-gray-100 hover:text-gray-900 border border-gray-200"
    : "text-gray-400 hover:bg-zinc-800 hover:text-white border border-transparent";
  const pageInactive  = isLight
    ? "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    : "text-gray-400 hover:bg-zinc-800 hover:text-white";
  const mobileBtn     = isLight
    ? "border border-gray-300 bg-white text-gray-600 hover:text-gray-900"
    : "border border-gray-700 bg-[#161618] text-gray-400 hover:text-white";
  const selectStyle   = isLight
    ? "border border-gray-300 bg-white text-gray-800 focus:border-[#dc3545] focus:ring-2 focus:ring-red-500/15 [&>option]:bg-white [&>option]:text-gray-800"
    : "border border-gray-700 bg-[#161618] text-gray-200 focus:border-[#B30D29] focus:ring-2 focus:ring-red-900/25 [&>option]:bg-[#161618] [&>option]:text-gray-200";

  const renderPerPageDropdown = () => {
    if (!hasPerPageSelector) return null;
    return (
      <label className="inline-flex items-center gap-2 text-sm">
        <span className={labelText}>Show</span>
        <select
          aria-label="Items per page"
          value={String(perPage ?? perPageOptions[0].value)}
          onChange={(e) => onPerPageChange(e.target.value)}
          className={`rounded-lg px-2.5 py-1.5 text-sm font-medium focus:outline-none cursor-pointer transition ${selectStyle}`}
        >
          {perPageOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
    );
  };

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t ${wrapperBorder} px-4 py-4 sm:px-6`}>
      {/* Mobile: summary + dropdown + Previous / Next */}
      <div className="flex flex-col gap-3 sm:hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className={`text-sm ${labelText}`}>
            Showing page{" "}
            <span className={`font-semibold ${labelBold}`}>{currentPage}</span>{" "}
            of{" "}
            <span className={`font-semibold ${labelBold}`}>{totalPages}</span>{" "}
            pages
          </p>
          {renderPerPageDropdown()}
        </div>

        {totalPages > 1 && (
          <div className="flex flex-1 justify-between">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`relative inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium disabled:opacity-40 transition cursor-pointer ${mobileBtn}`}
            >
              Previous
            </button>
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`relative ml-3 inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium disabled:opacity-40 transition cursor-pointer ${mobileBtn}`}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Desktop */}
      <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between gap-4">
        {/* "Showing page X of Y" label + optional per-page dropdown */}
        <div className="flex flex-wrap items-center gap-4">
          <p className={`text-sm ${labelText}`}>
            Showing page{" "}
            <span className={`font-semibold ${labelBold}`}>{currentPage}</span>{" "}
            of{" "}
            <span className={`font-semibold ${labelBold}`}>{totalPages}</span>{" "}
            pages
          </p>
          {renderPerPageDropdown()}
        </div>

        {/* Page number buttons */}
        {totalPages > 1 && (
          <div>
            <nav className="isolate inline-flex -space-x-px rounded-xl gap-1.5" aria-label="Pagination">
              {/* Prev arrow */}
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`relative inline-flex items-center rounded-xl p-2 disabled:opacity-30 cursor-pointer transition ${arrowBase}`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Page numbers */}
              {pages.map((p) => (
                <button
                  key={p}
                  onClick={() => onPageChange(p)}
                  className={`relative inline-flex items-center rounded-xl px-4 py-2 text-sm font-semibold transition cursor-pointer ${
                    p === currentPage
                      ? "bg-red-600 text-white shadow-md shadow-red-900/10"
                      : pageInactive
                  }`}
                >
                  {p}
                </button>
              ))}

              {/* Next arrow */}
              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`relative inline-flex items-center rounded-xl p-2 disabled:opacity-30 cursor-pointer transition ${arrowBase}`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}
