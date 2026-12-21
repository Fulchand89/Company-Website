"use client";

import React from "react";

export default function TestimonialSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-5 px-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="w-full max-w-[393px] min-h-[290px] flex flex-col rounded-[16px] bg-white p-6 shadow-[0_6px_18px_-2px_rgba(15,23,42,0.14),0_2px_6px_-1px_rgba(15,23,42,0.08)] animate-pulse border border-slate-300 mx-auto"
        >
          {/* Header avatar + stars placeholder */}
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="rounded-full bg-slate-200 w-[64px] h-[64px] shrink-0" />
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, s) => (
                <span key={s} className="w-5 h-5 bg-slate-200 rounded-full" />
              ))}
            </div>
          </div>

          {/* Body text placeholder */}
          <div className="space-y-2 mb-6">
            <div className="h-4 bg-slate-200 rounded w-full" />
            <div className="h-4 bg-slate-200 rounded w-11/12" />
            <div className="h-4 bg-slate-200 rounded w-5/6" />
          </div>

          <div className="mt-auto pt-2 space-y-2">
            {/* Name placeholder */}
            <div className="h-6 bg-slate-200 rounded w-32" />
            {/* Project details placeholder */}
            <div className="h-4 bg-slate-200 rounded w-48" />
          </div>
        </div>
      ))}
    </div>
  );
}
