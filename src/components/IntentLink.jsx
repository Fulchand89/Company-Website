"use client";

import { useState } from "react";
import Link, { useLinkStatus } from "next/link";
import { primaryRoutes, warmDevRoute } from "@/lib/primary-navigation";

function NavigationFeedback() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <span aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-0.5 bg-[#dc3545] motion-safe:animate-pulse" />
  );
}

export default function IntentLink({ children, onMouseEnter, onFocus, onTouchStart, ...props }) {
  const [prefetch, setPrefetch] = useState(false);
  const primary = primaryRoutes.includes(props.href);

  const prepareLink = () => {
    if (primary) {
      if (!navigator.connection?.saveData) warmDevRoute(props.href);
    } else {
      setPrefetch(true);
    }
  };

  return (
    <Link
      {...props}
      prefetch={primary ? true : prefetch ? null : false}
      onMouseEnter={(event) => {
        prepareLink();
        onMouseEnter?.(event);
      }}
      onFocus={(event) => {
        prepareLink();
        onFocus?.(event);
      }}
      onTouchStart={(event) => {
        prepareLink();
        onTouchStart?.(event);
      }}
    >
      {children}
      <NavigationFeedback />
    </Link>
  );
}
