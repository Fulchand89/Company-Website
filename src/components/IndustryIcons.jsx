"use client";

import { useId } from "react";
import {
  Activity,
  Award,
  BarChart3,
  BedDouble,
  Blocks,
  BookOpen,
  BrainCircuit,
  Building2,
  Calculator,
  CalendarCheck,
  ChefHat,
  ClipboardCheck,
  Compass,
  CreditCard,
  FileText,
  Globe,
  GraduationCap,
  Home,
  Hospital,
  Landmark,
  Megaphone,
  MessageSquare,
  MonitorSmartphone,
  PackageCheck,
  Pill,
  Plane,
  Receipt,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Stethoscope,
  Store,
  TrendingUp,
  Truck,
  Users,
  UtensilsCrossed,
  Video,
  Wallet,
  Warehouse,
} from "lucide-react";

export const INDUSTRY_ICON_CATALOG = {
  healthcare: {
    badgeClass: "bg-rose-500/15 border-rose-400/30",
    renderIcon: (gid) => (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="4" y1="6" x2="32" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>
        <path
          d="M18 31.2S5.5 23.4 5.5 13.7C5.5 9.6 8.7 6.5 12.7 6.5c2.3 0 4.3 1.1 5.3 2.7 1-1.6 3-2.7 5.3-2.7 4 0 7.2 3.1 7.2 7.2 0 9.7-12.5 17.5-12.5 17.5Z"
          fill={`url(#${gid})`}
        />
        <path
          d="M9.5 17.5h4.2l2.1-4.3 3.4 8.2 2.2-3.9h5.1"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  restaurant: {
    badgeClass: "bg-amber-500/15 border-amber-400/30",
    renderIcon: (gid) => (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="5" y1="8" x2="31" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        <circle cx="18" cy="8.5" r="2.3" fill="#FDE68A" />
        <path
          d="M6.5 23.5c0-6.4 5.1-11.5 11.5-11.5s11.5 5.1 11.5 11.5H6.5Z"
          fill={`url(#${gid})`}
        />
        <path d="M11.5 20c.8-2.4 2.5-4.1 4.8-4.8" stroke="#FEF3C7" strokeWidth="1.9" strokeLinecap="round" />
        <rect x="4.5" y="25.5" width="27" height="3.2" rx="1.6" fill="#FDBA74" />
      </svg>
    ),
  },
  travel: {
    badgeClass: "bg-sky-500/15 border-sky-400/30",
    renderIcon: (gid) => (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="5" y1="6" x2="31" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <circle cx="18" cy="18" r="12.5" fill="#0EA5E9" fillOpacity="0.18" stroke="#38BDF8" strokeWidth="1.7" />
        <path
          d="M29 9.2 19.6 15.8l-7.2-2.7-2.2 2.2 5.4 4-3.7 3.7-2.7-.6-1.5 1.5 3.6 1.8 1.8 3.6 1.5-1.5-.6-2.7 3.7-3.7 4 5.4 2.2-2.2-2.7-7.2L29 9.2Z"
          fill={`url(#${gid})`}
          stroke="#E0F2FE"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  realestate: {
    badgeClass: "bg-blue-500/15 border-blue-400/30",
    renderIcon: (gid) => (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="5" y1="6" x2="31" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect x="6" y="13" width="10" height="17" rx="1.8" fill="#1D4ED8" />
        <rect x="14" y="6" width="16" height="24" rx="2" fill={`url(#${gid})`} />
        <rect x="18" y="10" width="3" height="3" rx="0.6" fill="#FDE68A" />
        <rect x="23" y="10" width="3" height="3" rx="0.6" fill="#FDE68A" />
        <rect x="18" y="15.5" width="3" height="3" rx="0.6" fill="#BFDBFE" />
        <rect x="23" y="15.5" width="3" height="3" rx="0.6" fill="#FDE68A" />
        <rect x="9" y="17" width="2.8" height="2.8" rx="0.6" fill="#93C5FD" />
        <rect x="9" y="22" width="2.8" height="2.8" rx="0.6" fill="#93C5FD" />
        <rect x="20" y="22.5" width="4" height="7.5" rx="1" fill="#1E3A8A" />
      </svg>
    ),
  },
  "supply-chain": {
    badgeClass: "bg-violet-500/15 border-violet-400/30",
    renderIcon: (gid) => (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="6" y1="5" x2="30" y2="31" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <path d="M18 5 29 11.2v12.6L18 30 7 23.8V11.2L18 5Z" fill={`url(#${gid})`} />
        <path d="M18 5 29 11.2 18 17.5 7 11.2 18 5Z" fill="#DDD6FE" />
        <path d="M18 17.5V30" stroke="#4C1D95" strokeWidth="1.6" />
        <circle cx="7" cy="11.2" r="2.2" fill="#2DD4BF" />
        <circle cx="29" cy="11.2" r="2.2" fill="#2DD4BF" />
        <circle cx="18" cy="30" r="2.2" fill="#2DD4BF" />
      </svg>
    ),
  },
  "social-media-platform": {
    badgeClass: "bg-pink-500/15 border-pink-400/30",
    renderIcon: (gid) => (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="4" y1="6" x2="32" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F472B6" />
            <stop offset="100%" stopColor="#DB2777" />
          </linearGradient>
        </defs>
        <rect x="4.5" y="7" width="18" height="13.5" rx="4" fill={`url(#${gid})`} />
        <path d="M9.5 20.5 7.5 24.8l5-4.3" fill="#DB2777" />
        <rect x="15" y="15.5" width="16.5" height="12" rx="3.5" fill="#A855F7" />
        <path d="M26 27.5 28 31l-4.2-3.5" fill="#9333EA" />
        <circle cx="10.5" cy="13.8" r="1.4" fill="#FFFFFF" />
        <circle cx="14" cy="13.8" r="1.4" fill="#FFFFFF" />
        <circle cx="17.5" cy="13.8" r="1.4" fill="#FFFFFF" />
      </svg>
    ),
  },
  "fintech-application": {
    badgeClass: "bg-emerald-500/15 border-emerald-400/30",
    renderIcon: (gid) => (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="5" y1="6" x2="31" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <path d="M18 5.5 30 12H6l12-6.5Z" fill="#6EE7B7" />
        <rect x="7" y="13.5" width="22" height="2.4" rx="1" fill={`url(#${gid})`} />
        <rect x="9" y="16.8" width="3.2" height="9.2" rx="1" fill={`url(#${gid})`} />
        <rect x="16.4" y="16.8" width="3.2" height="9.2" rx="1" fill="#FBBF24" />
        <rect x="23.8" y="16.8" width="3.2" height="9.2" rx="1" fill={`url(#${gid})`} />
        <rect x="5.5" y="27" width="25" height="3.2" rx="1.4" fill="#10B981" />
      </svg>
    ),
  },
  "e-commerce": {
    badgeClass: "bg-orange-500/15 border-orange-400/30",
    renderIcon: (gid) => (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="5" y1="7" x2="31" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        <path
          d="M5.5 8h4l2.8 13.5h14.4l2.8-9.5H10.5"
          stroke={`url(#${gid})`}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M12.3 21.5h14.4l2.3-7.8H10.8l1.5 7.8Z" fill={`url(#${gid})`} fillOpacity="0.85" />
        <circle cx="14" cy="27.2" r="2.5" fill="#FBBF24" />
        <circle cx="25.2" cy="27.2" r="2.5" fill="#FBBF24" />
      </svg>
    ),
  },
  retail: {
    badgeClass: "bg-teal-500/15 border-teal-400/30",
    renderIcon: (gid) => (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="5" y1="7" x2="31" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2DD4BF" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
        </defs>
        <rect x="7" y="16" width="22" height="13.5" rx="2" fill={`url(#${gid})`} />
        <path d="M5 12 7.5 6.5h21L31 12v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-8 0v-3Z" fill="#FB7185" />
        <rect x="14.5" y="20.5" width="7" height="9" rx="1.2" fill="#CCFBF1" />
      </svg>
    ),
  },
  tutor: {
    badgeClass: "bg-indigo-500/15 border-indigo-400/30",
    renderIcon: (gid) => (
      <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="4" y1="8" x2="32" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <path d="M18 7.5 4.5 14.2 18 20.8l13.5-6.6L18 7.5Z" fill={`url(#${gid})`} />
        <path d="M10 17.5v6.4c0 2.5 3.6 4.6 8 4.6s8-2.1 8-4.6v-6.4l-8 3.9-8-3.9Z" fill="#6366F1" />
        <path d="M29.5 15.2v8.3" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="29.5" cy="24.6" r="1.8" fill="#FBBF24" />
      </svg>
    ),
  },
};

export function IndustryIconBadge({ slug, size = "md" }) {
  const uid = useId();
  const entry = INDUSTRY_ICON_CATALOG[slug] || INDUSTRY_ICON_CATALOG.healthcare;
  const sizeClass = size === "lg" ? "w-12 h-12 rounded-2xl" : "w-10 h-10 rounded-xl";

  return (
    <span
      className={`${sizeClass} border ${entry.badgeClass} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
    >
      {entry.renderIcon(uid)}
    </span>
  );
}

const SOLUTION_GRADIENTS = [
  "bg-gradient-to-br from-rose-500 to-red-600 shadow-rose-500/25",
  "bg-gradient-to-br from-sky-500 to-blue-600 shadow-sky-500/25",
  "bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-500/25",
  "bg-gradient-to-br from-amber-500 to-orange-600 shadow-amber-500/25",
  "bg-gradient-to-br from-violet-500 to-purple-600 shadow-violet-500/25",
  "bg-gradient-to-br from-cyan-500 to-teal-600 shadow-cyan-500/25",
  "bg-gradient-to-br from-fuchsia-500 to-pink-600 shadow-fuchsia-500/25",
  "bg-gradient-to-br from-indigo-500 to-blue-700 shadow-indigo-500/25",
  "bg-gradient-to-br from-orange-500 to-rose-600 shadow-orange-500/25",
];

const SOLUTION_ICON_RULES = [
  [/hospital/i, Hospital],
  [/telemedicine|live class|webinar|streaming/i, Video],
  [/health record|ehr|content management|course/i, FileText],
  [/pharmacy/i, Pill],
  [/monitoring|iot/i, Activity],
  [/billing|claims/i, Receipt],
  [/mortgage|loan|lending/i, Calculator],
  [/wallet/i, Wallet],
  [/payment|pos|multi-currency/i, CreditCard],
  [/blockchain|crypto/i, Blocks],
  [/banking/i, Landmark],
  [/compliance|regtech|moderation/i, ShieldCheck],
  [/investment|trading|forecasting|price estimation/i, TrendingUp],
  [/analytics/i, BarChart3],
  [/warehouse/i, Warehouse],
  [/logistics|delivery|fleet/i, Truck],
  [/inventory|stock/i, PackageCheck],
  [/procurement|assessment|store operations|student management|restaurant management/i, ClipboardCheck],
  [/cloud kitchen/i, ChefHat],
  [/restaurant/i, UtensilsCrossed],
  [/flight/i, Plane],
  [/hotel/i, BedDouble],
  [/virtual property|travel booking/i, Compass],
  [/e-learning/i, GraduationCap],
  [/lms|learning management/i, BookOpen],
  [/appointment|booking|scheduling|package management/i, CalendarCheck],
  [/messaging|notification/i, MessageSquare],
  [/influencer/i, Megaphone],
  [/social networking/i, Share2],
  [/loyalty|exam/i, Award],
  [/smart property/i, Building2],
  [/property listing/i, Home],
  [/multi-vendor|retail management/i, Store],
  [/online store|commerce/i, ShoppingBag],
  [/ordering|order management/i, ShoppingCart],
  [/ai-powered.*(recommend|travel)/i, Sparkles],
  [/ai-powered|ai in|personalized learning|diagnostics/i, BrainCircuit],
  [/crm|community|forum|vendor|supplier|tutoring|agent|broker/i, Users],
  [/fintech platform|tech in restaurants|restaurants technology/i, MonitorSmartphone],
  [/ota|marketplace|digital commerce|omnichannel|supply chain management|digital restaurant/i, Globe],
  [/patient|doctor|health/i, Stethoscope],
];

function resolveSolutionIcon(title = "") {
  for (const [pattern, Icon] of SOLUTION_ICON_RULES) {
    if (pattern.test(title)) return Icon;
  }
  return Sparkles;
}

export function IndustrySolutionBadge({ title, index = 0 }) {
  const Icon = resolveSolutionIcon(title);
  const gradientClass = SOLUTION_GRADIENTS[index % SOLUTION_GRADIENTS.length];

  return (
    <span
      className={`w-11 h-11 rounded-xl ${gradientClass} shadow-sm flex items-center justify-center shrink-0 text-white`}
    >
      <Icon className="w-5 h-5" strokeWidth={2.1} aria-hidden="true" />
    </span>
  );
}
