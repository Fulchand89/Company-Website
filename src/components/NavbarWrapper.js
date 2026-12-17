"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const Navbar = dynamic(() => import("@/components/Navbar"));

/**
 * Thin client boundary — the only reason this file is a Client Component is
 * to call usePathname(). It renders nothing when the current route is under
 * /admin, otherwise it renders the Navbar.
 *
 * Loading Navbar dynamically keeps it out of /admin route client chunks.
 */
export default function NavbarWrapper() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return <Navbar />;
}
