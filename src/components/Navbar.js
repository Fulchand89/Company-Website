"use client";
import { useState, useEffect, useRef } from "react";
import Link from "@/components/IntentLink";
import Image from "@/components/SiteImage";
import BrandLogo from "@/components/BrandLogo";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (name) =>
    setOpenDropdown(openDropdown === name ? null : name);

  const closeAll = () => {
    setOpenDropdown(null);
    setMenuOpen(false);
  };

  /* ── Industries data ── */
  const industries = [
    { name: "Healthcare", img: "img1.png", href: "/industry/healthcare", desc: "Digital health platforms and patient portal solutions." },
    { name: "Food & Restaurant", img: "img2.png", href: "/industry/restaurant", desc: "Online food ordering and restaurant POS applications." },
    { name: "Travel", img: "img3.png", href: "/industry/travel", desc: "Travel booking engines and itinerary management systems." },
    { name: "Real Estate", img: "img4.png", href: "/industry/realestate", desc: "Property listing portals and real estate CRM tools." },
    { name: "Supply Chain", img: "img5.png", href: "/industry/supply-chain", desc: "Logistics tracking and inventory management systems." },
    { name: "Social Media Platform", img: "img6.png", href: "/industry/social-media-platform", desc: "Interactive community and social network applications." },
    { name: "Fintech Applications", img: "img7.png", href: "/industry/fintech-application", desc: "Secure digital banking and payment processing apps." },
    { name: "E-Commerce Solutions", img: "img8.png", href: "/industry/e-commerce", desc: "Scalable online storefronts and shopping portals." },
    { name: "Retails", img: "img9.png", href: "/industry/retail", desc: "Retail POS and omnichannel management software." },
    { name: "Tutors", img: "img10.png", href: "/industry/tutor", desc: "E-learning platforms and online tutoring portals." },
  ];

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 px-4 lg:px-6 backdrop-blur-[8px] bg-black/60 transition duration-300 ease-in-out ${scrolled ? "shadow-lg" : ""
        }`}
    >
      <div className="container mx-auto py-3 lg:py-4 xl:py-5 flex items-center justify-between">

        {/* ── Logo ── */}
        <Link href="/" className="navbar-brand shrink-0">
          <BrandLogo
            width={160}
            height={64}
            priority
            className="h-[40px] xl:h-[50px] 2xl:h-[55px] w-auto shrink-0"
            style={{ width: "auto" }}
          />
        </Link>

        {/* ── Hamburger ── */}
        <button
          className="lg:hidden text-white border-0 text-2xl"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        {/* ── Menu ── */}
        <div
          className={`${menuOpen ? "flex" : "hidden"
            } lg:flex flex-col lg:flex-row lg:items-center max-lg:absolute max-lg:top-full max-lg:left-0 max-lg:right-0 max-lg:bg-black max-lg:p-5 max-lg:max-h-[80vh] max-lg:overflow-y-auto`}
        >
          <ul className="flex flex-col lg:flex-row lg:gap-3 xl:gap-6 2xl:gap-8 gap-2 list-none m-0 p-0">

            {/* Home */}
            <li>
              <Link
                href="/"
                className="text-white text-sm xl:text-base font-medium hover:text-[#b30d29] transition duration-200 block py-2 lg:py-0"
                onClick={closeAll}
              >
                Home
              </Link>
            </li>

            {/* About */}
            <li>
              <Link
                href="/about"
                className="text-white text-sm xl:text-base font-medium hover:text-[#b30d29] transition duration-200 block py-2 lg:py-0"
                onClick={closeAll}
              >
                About Us
              </Link>
            </li>

            {/* ── SERVICES ── */}
            <li className="relative">
              <button
                className="text-white text-sm xl:text-base font-medium hover:text-[#b30d29] transition duration-200 dropdown-toggle block py-2 lg:py-0 bg-transparent border-0 cursor-pointer whitespace-nowrap"
                onClick={() => toggleDropdown("services")}
                onMouseEnter={() => { if (window.innerWidth >= 1024) setOpenDropdown("services"); }}
              >
                Services ↓
              </button>

              {/* Services mega-dropdown */}
              {openDropdown === "services" && (
                <div
                  className="lg:fixed lg:left-0 lg:right-0 lg:top-[64px] xl:top-[80px] 2xl:top-[88px] rounded-2xl lg:rounded-b-3xl pt-5 pb-10 px-6 bg-[#111]/95 backdrop-blur-2xl border-t border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.9)] z-50"
                  onMouseLeave={() => { if (window.innerWidth >= 1024) setOpenDropdown(null); }}
                >
                  {/* Responsive grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 xl:gap-5 max-w-7xl mx-auto px-4 lg:px-6 xl:px-10">
                    {/* Mobile Development */}
                    <div className="rounded-lg bg-[#202020] p-4 text-white transition duration-300 hover:border-[#e52e42]/40">
                      <h6 className="mb-3 text-base font-bold text-[#d30d31]">
                        <Link href="/service/app" className="hover:underline" onClick={closeAll}>
                          Mobile App
                        </Link>
                      </h6>
                      <ul className="space-y-2.5">
                        {[
                          ["Flutter App Development", "/service/app/flutter"],
                          ["Android App Development", "/service/app/android"],
                          ["iOS App Development", "/service/app/ios"],
                          ["React Native", "/service/app/react-native"],
                          ["Machine Learning & AI", "/service/app/machine-learning"],
                          ["Java Development", "/service/app/java"],
                        ].map(([label, href]) => (
                          <li key={label}>
                            <Link href={href} className="block text-sm font-medium text-white transition duration-200 hover:text-[#e52e42]" onClick={closeAll}>
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Frontend & Web */}
                    <div className="rounded-lg bg-[#202020] p-4 text-white transition duration-300 hover:border-[#e52e42]/40">
                      <h6 className="mb-3 text-base font-bold text-[#d30d31]">
                        <Link href="/service/web" className="hover:underline" onClick={closeAll}>
                          Frontend &amp; Web
                        </Link>
                      </h6>
                      <ul className="space-y-2.5">
                        {[
                          ["All Web Services", "/service/web"],
                          ["React.js Development", "/service/web/react"],
                          ["Vue.js Development", "/service/web/vue"],
                          ["Angular Development", "/service/web/angular"],
                          ["Next.js (React SSR)", "/service/web/nextjs"],
                          ["MERN Stack", "/service/web/mern"],
                        ].map(([label, href]) => (
                          <li key={label}>
                            <Link href={href} className="block text-sm font-medium text-white transition duration-200 hover:text-[#e52e42]" onClick={closeAll}>
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Backend & APIs */}
                    <div className="rounded-lg bg-[#202020] p-4 text-white transition duration-300 hover:border-[#e52e42]/40">
                      <h6 className="mb-3 text-base font-bold text-[#d30d31]">
                        <Link href="/service/web/nodejs" className="hover:underline" onClick={closeAll}>
                          Backend &amp; APIs
                        </Link>
                      </h6>
                      <ul className="space-y-2.5">
                        {[
                          ["Node.js Development", "/service/web/nodejs"],
                          ["Express.js Development", "/service/web/expressjs"],
                          ["PHP Development", "/service/web/php"],
                          ["Python Web Development", "/service/web/python"],
                          ["REST APIs", "/service/web/rest-apis"],
                          ["Laravel Development", "/service/web/laravel"],
                          ["DOT NET Development", "/service/web/dotnet"],
                        ].map(([label, href]) => (
                          <li key={label}>
                            <Link href={href} className="block text-sm font-medium text-white transition duration-200 hover:text-[#e52e42]" onClick={closeAll}>
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CMS & E-Commerce */}
                    <div className="rounded-lg bg-[#202020] p-4 text-white transition duration-300 hover:border-[#e52e42]/40">
                      <h6 className="mb-3 text-base font-bold text-[#d30d31]">
                        <Link href="/service/web/shopify" className="hover:underline" onClick={closeAll}>
                          CMS &amp; E-Commerce
                        </Link>
                      </h6>
                      <ul className="space-y-2.5">
                        {[
                          ["WordPress Development", "/service/web/wordpress"],
                          ["Shopify Development", "/service/web/shopify"],
                          ["WooCommerce Stores", "/service/web/woocommerce"],
                          ["Magento Development", "/service/web/magento"],
                          ["BigCommerce Solutions", "/service/web/bigcommerce"],
                          ["PrestaShop Stores", "/service/web/prestashop"],
                        ].map(([label, href]) => (
                          <li key={label}>
                            <Link href={href} className="block text-sm font-medium text-white transition duration-200 hover:text-[#e52e42]" onClick={closeAll}>
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* UI/UX & Digital Marketing */}
                    <div className="rounded-lg bg-[#202020] p-4 text-white transition duration-300 hover:border-[#e52e42]/40">
                      <h6 className="mb-3 text-base font-bold text-[#d30d31]">
                        <Link href="/service" className="hover:underline" onClick={closeAll}>
                          UI/UX &amp; Marketing
                        </Link>
                      </h6>
                      <ul className="space-y-2.5">
                        {[
                          ["All Services Hub", "/service"],
                          ["UI/UX Design", "/service/ui-ux"],
                          ["Website Design", "/service/ui-ux/website-design"],
                          ["Application Design", "/service/ui-ux/application-design"],
                          ["Responsive Design", "/service/ui-ux/responsive-design"],
                          ["Digital Marketing & SEO", "/service/digital-marketing"],
                        ].map(([label, href]) => (
                          <li key={label}>
                            <Link href={href} className="block text-sm font-medium text-white transition duration-200 hover:text-[#e52e42]" onClick={closeAll}>
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </li>

            {/* ── INDUSTRIES ── */}
            <li className="relative">
              <button
                className="text-white text-sm xl:text-base font-medium hover:text-[#b30d29] transition duration-200 dropdown-toggle block py-2 lg:py-0 bg-transparent border-0 cursor-pointer whitespace-nowrap"
                onClick={() => toggleDropdown("industries")}
                onMouseEnter={() => { if (window.innerWidth >= 1024) setOpenDropdown("industries"); }}
              >
                Industries ↓
              </button>

              {/* Industries mega-dropdown */}
              {openDropdown === "industries" && (
                <div
                  className="lg:fixed lg:left-0 lg:right-0 lg:top-[64px] xl:top-[80px] 2xl:top-[88px] rounded-2xl lg:rounded-b-3xl pt-4 pb-10 px-6 bg-[#111]/95 backdrop-blur-2xl border-t border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.9)] z-50"
                  onMouseLeave={() => { if (window.innerWidth >= 1024) setOpenDropdown(null); }}
                >
                  {/* Responsive grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6 2xl:gap-8 max-w-7xl mx-auto px-4 lg:px-6 xl:px-12 2xl:px-16">
                    {industries.map((item) => (
                      <Link key={item.name} href={item.href} className="no-underline" onClick={closeAll}>
                        <div className="min-h-[99px] h-auto rounded-md border border-white/5 bg-[#202020] p-4 text-white transition duration-300 hover:border-[#e52e42]/40 hover:-translate-y-1 flex flex-col justify-between">
                          <div>
                            <div className="mb-1 flex items-center gap-2">
                              <Image
                                src={`/assets/images/topbar/${item.img}`}
                                alt={item.name}
                                width={28}
                                height={28}
                                className="object-contain shrink-0"
                              />
                              <span className="text-sm xl:text-base font-bold leading-5 text-white">{item.name}</span>
                            </div>
                            <p className="text-xs leading-5 text-white">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>

            {/* Portfolio */}
            <li>
              <Link href="/portfolio" className="text-white text-sm xl:text-base font-medium hover:text-[#b30d29] transition duration-200 block py-2 lg:py-0" onClick={closeAll}>
                Portfolio
              </Link>
            </li>

            {/* Testimonial */}
            <li>
              <Link href="/testimonial" className="text-white text-sm xl:text-base font-medium hover:text-[#b30d29] transition duration-200 block py-2 lg:py-0" onClick={closeAll}>
                Testimonial
              </Link>
            </li>

            {/* Blogs */}
            <li>
              <Link href="/blog" className="text-white text-sm xl:text-base font-medium hover:text-[#b30d29] transition duration-200 block py-2 lg:py-0" onClick={closeAll}>
                Blogs
              </Link>
            </li>

            {/* Careers */}
            <li>
              <Link href="/careers" className="text-white text-sm xl:text-base font-medium hover:text-[#b30d29] transition duration-200 block py-2 lg:py-0" onClick={closeAll}>
                Careers
              </Link>
            </li>

            {/* Mobile Find a Developer */}
            <li className="lg:hidden mt-2">
              <Link
                href="/find-developer"
                className="inline-flex items-center justify-center border border-white/20 bg-transparent px-4 py-2 text-white transition duration-200 hover:bg-white/10 w-full rounded text-sm"
                onClick={closeAll}
              >
                Find a Developer
              </Link>
            </li>

            {/* Mobile Contact */}
            <li className="lg:hidden mt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border border-[#b30d29] bg-transparent px-4 py-2 text-[#b30d29] transition duration-200 hover:bg-[#b30d29] hover:text-white w-full rounded text-sm"
                onClick={closeAll}
              >
                Contact Us
              </Link>
            </li>

          </ul>
        </div>

        {/* ── Desktop Find a Developer + Contact ── */}
        <div className="hidden lg:flex ml-2 gap-2 xl:gap-3 2xl:gap-4">
          <Link
            href="/find-developer"
            className="inline-flex items-center justify-center border border-white/20 bg-transparent px-2.5 py-1.5 xl:px-4 xl:py-2 2xl:px-5 2xl:py-2.5 text-white transition duration-200 hover:bg-white/10 rounded-[10px] xl:rounded-[12px] no-underline whitespace-nowrap text-xs xl:text-sm 2xl:text-base font-medium"
          >
            Find a Developer →
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-[#b30d29] bg-transparent px-2.5 py-1.5 xl:px-4 xl:py-2 2xl:px-5 2xl:py-2.5 text-[#b30d29] transition duration-200 hover:bg-[#b30d29] hover:text-white rounded-[10px] xl:rounded-[12px] no-underline whitespace-nowrap text-xs xl:text-sm 2xl:text-base font-medium"
          >
            Contact →
          </Link>
        </div>

      </div>
    </nav>
  );
}
