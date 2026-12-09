"use client";

import { useState } from "react";
import Link, { useLinkStatus } from "next/link";

function NavigationFeedback() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <span aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-0.5 bg-[#dc3545] motion-safe:animate-pulse" />
  );
}

export default function IntentLink({ children, onMouseEnter, onFocus, onTouchStart, ...props }) {
  const [prefetch, setPrefetch] = useState(false);

  return (
    <Link
      {...props}
      prefetch={prefetch ? null : false}
      onMouseEnter={(event) => {
        setPrefetch(true);
        onMouseEnter?.(event);
      }}
      onFocus={(event) => {
        setPrefetch(true);
        onFocus?.(event);
      }}
      onTouchStart={(event) => {
        setPrefetch(true);
        onTouchStart?.(event);
      }}
    >
      {children}
      <NavigationFeedback />
    </Link>
  );
}
