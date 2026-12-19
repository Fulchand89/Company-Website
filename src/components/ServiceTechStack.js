import React from "react";

/**
 * Full-color vector SVG catalog for Service pages.
 * Keys map both semantic tech slugs (preferred) and legacy numeric IDs (1..18)
 * so existing callers remain backwards-compatible while displaying colorful icons
 * and clear technology names underneath.
 */
const LEGACY_ID_TO_KEY = {
  1: "nodejs",
  2: "react",
  3: "nextjs",
  4: "postgresql",
  5: "mysql",
  6: "wordpress",
  7: "html5",
  8: "css3",
  9: "shopify",
  10: "mongodb",
  11: "typescript",
  12: "flutter",
  13: "php",
  14: "laravel",
  15: "express",
  16: "remix",
  17: "cloudflare",
  18: "tailwind",
};

const TECH_CATALOG = {
  nodejs: {
    name: "Node.js",
    accent: "#5FA04E",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path
          d="M24 4L41.3 14V34L24 44L6.7 34V14L24 4Z"
          fill="#4E9A42"
          stroke="#74D15B"
          strokeWidth="1.5"
        />
        <text
          x="24"
          y="29"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="15"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  react: {
    name: "React",
    accent: "#61DAFB",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <circle cx="24" cy="24" r="3.8" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="2.3" fill="none">
          <ellipse cx="24" cy="24" rx="18" ry="6.8" />
          <ellipse cx="24" cy="24" rx="18" ry="6.8" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="18" ry="6.8" transform="rotate(120 24 24)" />
        </g>
      </svg>
    ),
  },
  "react-native": {
    name: "React Native",
    accent: "#8B5CF6",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <defs>
          <linearGradient id="gtw-rn-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D8FF" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="3.8" fill="#00D8FF" />
        <g stroke="url(#gtw-rn-grad)" strokeWidth="2.4" fill="none">
          <ellipse cx="24" cy="24" rx="18" ry="6.8" />
          <ellipse cx="24" cy="24" rx="18" ry="6.8" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="18" ry="6.8" transform="rotate(120 24 24)" />
        </g>
      </svg>
    ),
  },
  nextjs: {
    name: "Next.js",
    accent: "#38BDF8",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <defs>
          <linearGradient id="gtw-next-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="19" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
        <path
          d="M16.5 31.5V16.5L32.8 36.2"
          stroke="url(#gtw-next-line)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <line
          x1="31"
          y1="16.5"
          x2="31"
          y2="27"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  postgresql: {
    name: "PostgreSQL",
    accent: "#3B82F6",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path
          d="M17 14C10 12 7 16 8 22C9 27 13 28 17 26L18 32C18.5 36.5 21 39.5 25 39.5C27.5 39.5 29.5 37.5 28.5 35.5C27.5 36.5 25 36 24.5 33L24 26H31C35 28 39 27 40 22C41 16 38 12 31 14C28.5 10.5 19.5 10.5 17 14Z"
          fill="#336791"
          stroke="#60A5FA"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M18 25Q14 29.5 11.5 28" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M30 25Q34 29.5 36.5 28" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <circle cx="20" cy="19.5" r="1.7" fill="#FFFFFF" />
        <circle cx="28" cy="19.5" r="1.7" fill="#FFFFFF" />
      </svg>
    ),
  },
  mysql: {
    name: "MySQL",
    accent: "#00A8CC",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect
          x="5"
          y="8"
          width="38"
          height="32"
          rx="9"
          fill="#06283D"
          stroke="#00A8CC"
          strokeWidth="1.8"
        />
        <path
          d="M11 31C14 20 20 14 28 15C24 17 22 20 23 23C26 22 30 22 35 25C30 26 27 28 26 31C23 28 19 28 11 31Z"
          fill="#00A8CC"
        />
        <path
          d="M13 33.5C19 31.2 27 31.2 35 33.5"
          stroke="#F29111"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
  },
  wordpress: {
    name: "WordPress",
    accent: "#21759B",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <circle cx="24" cy="24" r="19" fill="#21759B" stroke="#7DD3FC" strokeWidth="1.5" />
        <path
          d="M10.5 17.5H15.8L20.1 30.8L24.2 19.6L28.5 30.8L32.8 18.6C32 16.5 31.4 15.2 32.8 13.8C34 15.2 36.2 18.4 36.2 23.2C36.2 28.4 33 34 29.5 35.8L24.2 22.8L18.8 35.8C13.8 33.6 10.2 28.5 10.2 23.2C10.2 21.1 10.3 19.2 10.5 17.5Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  html5: {
    name: "HTML5",
    accent: "#E34F26",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path d="M9 7H39L36.2 37.8L24 41.2L11.8 37.8L9 7Z" fill="#E34F26" />
        <path d="M24 9.8V38.4L33.9 35.7L36.2 9.8H24Z" fill="#EF652A" />
        <path
          d="M15.5 14H32.5L31.9 18.5H20.3L20.8 23H31.5L30.4 34L24 35.8L17.6 34L17.2 28.8H21.6L21.9 31.2L24 31.8L26.1 31.2L26.6 27H16.8L15.5 14Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  css3: {
    name: "CSS3",
    accent: "#1572B6",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path d="M9 7H39L36.2 37.8L24 41.2L11.8 37.8L9 7Z" fill="#1572B6" />
        <path d="M24 9.8V38.4L33.9 35.7L36.2 9.8H24Z" fill="#33A9DC" />
        <path
          d="M15.6 14H32.4L31.4 23H20.8L21.2 27H30.8L30 34L24 35.8L18 34L17.6 29.2H22L22.2 31.3L24 31.9L25.8 31.3L26.2 27.2H17.2L16.8 23H27.3L27.7 18.4H16L15.6 14Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  shopify: {
    name: "Shopify",
    accent: "#95BF47",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path
          d="M19 13C19 9.5 21.2 7.5 24 7.5C26.8 7.5 29 9.5 29 13"
          stroke="#5E8E3E"
          strokeWidth="2.8"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M12.5 14H35.5L38 40H10L12.5 14Z" fill="#95BF47" />
        <path d="M31.5 14H35.5L38 40H31.5V14Z" fill="#5E8E3E" />
        <text
          x="23"
          y="33"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="18"
          fontWeight="800"
          fontStyle="italic"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          S
        </text>
      </svg>
    ),
  },
  mongodb: {
    name: "MongoDB",
    accent: "#00ED64",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path
          d="M24 5C17 13 15 21 15 27.5C15 33.8 19 38.2 24 40.5V5Z"
          fill="#13AA52"
        />
        <path
          d="M24 5C31 13 33 21 33 27.5C33 33.8 29 38.2 24 40.5V5Z"
          fill="#00ED64"
        />
        <line x1="24" y1="38" x2="24" y2="44" stroke="#B8C4C2" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  typescript: {
    name: "TypeScript",
    accent: "#3178C6",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="7" y="7" width="34" height="34" rx="6" fill="#3178C6" />
        <text
          x="35.5"
          y="36"
          textAnchor="end"
          fill="#FFFFFF"
          fontSize="17"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          TS
        </text>
      </svg>
    ),
  },
  javascript: {
    name: "JavaScript",
    accent: "#F7DF1E",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="7" y="7" width="34" height="34" rx="6" fill="#F7DF1E" />
        <text
          x="35.5"
          y="36"
          textAnchor="end"
          fill="#111827"
          fontSize="17"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          JS
        </text>
      </svg>
    ),
  },
  flutter: {
    name: "Flutter",
    accent: "#54C5F8",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="26,6 9,23 14.3,28.3 36.6,6" fill="#54C5F8" />
        <polygon points="26,22.5 17,31.5 22.3,36.8 36.6,22.5" fill="#54C5F8" />
        <polygon points="17,31.5 22.3,36.8 27.6,31.5 22.3,26.2" fill="#29B6F6" />
        <polygon points="22.3,36.8 27.6,42 36.6,42 27.6,31.5" fill="#01579B" />
      </svg>
    ),
  },
  dart: {
    name: "Dart",
    accent: "#00B4AB",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="13,13 31,13 40,22 22,22" fill="#40C4FF" />
        <polygon points="13,13 22,22 22,38 9,25" fill="#00B4AB" />
        <polygon points="22,22 40,22 40,35 33,40 22,38" fill="#0175C2" />
      </svg>
    ),
  },
  php: {
    name: "PHP",
    accent: "#777BB4",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <ellipse
          cx="24"
          cy="24"
          rx="20"
          ry="11.5"
          fill="#777BB4"
          stroke="#C7D2FE"
          strokeWidth="1.6"
        />
        <text
          x="24"
          y="29"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="14.5"
          fontWeight="800"
          fontStyle="italic"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          php
        </text>
      </svg>
    ),
  },
  laravel: {
    name: "Laravel",
    accent: "#FF2D20",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <g stroke="#FF2D20" strokeWidth="2.1" strokeLinejoin="round" fill="none">
          <polygon points="10,11 16,7.5 22,11 16,14.5" fill="#FF2D20" fillOpacity="0.22" />
          <polygon points="10,11 16,14.5 16,29.5 10,26" fill="#FF2D20" fillOpacity="0.12" />
          <polygon points="16,14.5 22,11 22,26 16,29.5" />
          <polygon points="16,29.5 22,26 32,31.5 26,35" fill="#FF2D20" fillOpacity="0.25" />
          <polygon points="10,26 16,29.5 26,35 26,41 10,32" />
          <polygon points="26,21 32,17.5 38,21 32,24.5" fill="#FF2D20" fillOpacity="0.28" />
          <polygon points="26,21 32,24.5 32,31.5 26,35" />
          <polygon points="32,24.5 38,21 38,34 26,41 26,35 32,31.5" fill="#FF2D20" fillOpacity="0.18" />
        </g>
      </svg>
    ),
  },
  express: {
    name: "Express.js",
    accent: "#FACC15",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect
          x="6"
          y="10"
          width="36"
          height="28"
          rx="8"
          fill="#1F1B08"
          stroke="#FACC15"
          strokeWidth="2"
        />
        <text
          x="24"
          y="30"
          textAnchor="middle"
          fill="#FACC15"
          fontSize="17"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          ex
        </text>
      </svg>
    ),
  },
  remix: {
    name: "Remix",
    accent: "#3992FF",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect
          x="7"
          y="7"
          width="34"
          height="34"
          rx="8"
          fill="#0F172A"
          stroke="#3992FF"
          strokeWidth="2"
        />
        <path
          d="M16 14H27.5C31.5 14 33.8 16.2 33.8 19.6C33.8 22.8 31.8 24.7 28.4 25.1L34 34H28.3L23.2 25.5H16V21.5H26.4C28 21.5 28.9 20.8 28.9 19.6C28.9 18.4 28 17.8 26.4 17.8H16V14ZM16 29.5H21.2V34H16V29.5Z"
          fill="#60A5FA"
        />
      </svg>
    ),
  },
  cloudflare: {
    name: "Cloudflare",
    accent: "#F38020",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path
          d="M12 34H37.5C40.5 34 42.5 32 42.5 29.2C42.5 26.6 40.6 24.6 38 24.4C37.6 18.8 33 14.5 27.2 14.5C22.4 14.5 18.3 17.5 16.8 21.8C15.9 21.2 14.7 20.9 13.5 20.9C9.9 20.9 7 23.8 7 27.4C7 31 9.2 34 12 34Z"
          fill="#F38020"
        />
        <path
          d="M31.5 34H39.8C41.8 34 43 32.6 43 30.8C43 28.9 41.6 27.6 39.7 27.6H31.5L34.5 34Z"
          fill="#FAAE40"
        />
      </svg>
    ),
  },
  tailwind: {
    name: "Tailwind CSS",
    accent: "#38BDF8",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path
          d="M24 13C18.4 13 14.9 15.8 13.5 21.4C15.6 18.6 18.1 17.6 20.9 18.3C22.5 18.7 23.6 19.8 24.9 21.1C27 23.2 29.4 25.6 34.5 25.6C40.1 25.6 43.6 22.8 45 17.2C42.9 20 40.4 21 37.6 20.3C36 19.9 34.9 18.8 33.6 17.5C31.5 15.4 29.1 13 24 13ZM13.5 25.6C7.9 25.6 4.4 28.4 3 34C5.1 31.2 7.6 30.2 10.4 30.9C12 31.3 13.1 32.4 14.4 33.7C16.5 35.8 18.9 38.2 24 38.2C29.6 38.2 33.1 35.4 34.5 29.8C32.4 32.6 29.9 33.6 27.1 32.9C25.5 32.5 24.4 31.4 23.1 30.1C21 28 18.6 25.6 13.5 25.6Z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  kotlin: {
    name: "Kotlin",
    accent: "#7F52FF",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <defs>
          <linearGradient id="gtw-kotlin-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7F52FF" />
            <stop offset="50%" stopColor="#C711E1" />
            <stop offset="100%" stopColor="#F88909" />
          </linearGradient>
        </defs>
        <polygon points="8,8 40,8 24,24 40,40 8,40" fill="url(#gtw-kotlin-grad)" />
      </svg>
    ),
  },
  android: {
    name: "Android",
    accent: "#3DDC84",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <line x1="17" y1="17" x2="13" y2="10" stroke="#3DDC84" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="31" y1="17" x2="35" y2="10" stroke="#3DDC84" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M9 33C9 22 15.5 15.5 24 15.5C32.5 15.5 39 22 39 33H9Z" fill="#3DDC84" />
        <circle cx="18" cy="25" r="2.2" fill="#0A1910" />
        <circle cx="30" cy="25" r="2.2" fill="#0A1910" />
      </svg>
    ),
  },
  swift: {
    name: "Swift",
    accent: "#F05138",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <defs>
          <linearGradient id="gtw-swift-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF914D" />
            <stop offset="100%" stopColor="#F05138" />
          </linearGradient>
        </defs>
        <rect x="7" y="7" width="34" height="34" rx="9" fill="url(#gtw-swift-grad)" />
        <path
          d="M34.5 30.8C36 26.8 34.4 20.5 28.4 15.8C31.2 19.6 31.8 23.2 29.8 25.7C26.2 23.3 21.8 19.1 17.5 14.8C19.8 18.6 22.8 21.9 25.6 24.4C22.4 22.8 18.2 19.7 14.8 16.2C17.4 20.8 21.6 24.8 25.6 27.6C21.2 29.8 15.4 28.8 12.2 25.6C15.5 32.5 24.5 35.8 31.5 32.5C33.1 33.4 35.2 34.5 36.2 36C36.5 34.2 35.8 32 34.5 30.8Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  ios: {
    name: "Apple iOS",
    accent: "#0EA5E9",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <defs>
          <linearGradient id="gtw-ios-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect x="7" y="7" width="34" height="34" rx="9" fill="url(#gtw-ios-grad)" />
        <path
          d="M24 14L15 32M24 14L33 32M13.5 27.5H34.5"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  firebase: {
    name: "Firebase",
    accent: "#FFCA28",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="12,35 16.5,8.5 25,24.5" fill="#FFA000" />
        <polygon points="12,35 28.5,18.5 23.5,14" fill="#F57C00" />
        <polygon points="12,35 32.5,15.5 36,35 24,42" fill="#FFCA28" />
      </svg>
    ),
  },
  java: {
    name: "Java",
    accent: "#F89820",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path
          d="M21 15C21 12 25 11 24 8M27 16C27 13.5 31 12.5 30 9.5"
          stroke="#EA2D2E"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M14 21H32V29C32 33 28.5 35.5 23 35.5C17.5 35.5 14 33 14 29V21Z" fill="#007396" />
        <path d="M32 23H35C36.8 23 38 24.2 38 26C38 27.8 36.8 29 35 29H32" stroke="#007396" strokeWidth="2.5" fill="none" />
        <ellipse cx="23" cy="39" rx="12.5" ry="2.4" fill="#F89820" />
      </svg>
    ),
  },
  spring: {
    name: "Spring Boot",
    accent: "#6DB33F",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path d="M24 5L40 14.5V33.5L24 43L8 33.5V14.5L24 5Z" fill="#6DB33F" />
        <circle cx="24" cy="25" r="7.5" stroke="#FFFFFF" strokeWidth="2.6" fill="none" />
        <line x1="24" y1="15" x2="24" y2="24" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  python: {
    name: "Python",
    accent: "#3776AB",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path
          d="M23.8 7C16.8 7 17 10.1 17 10.1V13.8H24.1V15.2H13.5C13.5 15.2 8.5 14.7 8.5 22.5C8.5 30.3 12.8 29.8 12.8 29.8H16.2V26C16.2 26 16 21.7 20.4 21.7H27.3C27.3 21.7 31.2 21.8 31.2 18V11.3C31.2 11.3 31.7 7 23.8 7ZM19.8 9.6C20.6 9.6 21.2 10.2 21.2 11C21.2 11.8 20.6 12.4 19.8 12.4C19 12.4 18.4 11.8 18.4 11C18.4 10.2 19 9.6 19.8 9.6Z"
          fill="#3776AB"
        />
        <path
          d="M24.2 41C31.2 41 31 37.9 31 37.9V34.2H23.9V32.8H34.5C34.5 32.8 39.5 33.3 39.5 25.5C39.5 17.7 35.2 18.2 35.2 18.2H31.8V22C31.8 22 32 26.3 27.6 26.3H20.7C20.7 26.3 16.8 26.2 16.8 30V36.7C16.8 36.7 16.3 41 24.2 41ZM28.2 38.4C27.4 38.4 26.8 37.8 26.8 37C26.8 36.2 27.4 35.6 28.2 35.6C29 35.6 29.6 36.2 29.6 37C29.6 37.8 29 38.4 28.2 38.4Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  tensorflow: {
    name: "TensorFlow",
    accent: "#FF6F00",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="24,6 8,15.5 8,23.5 18,17.8 18,39 24,42.5" fill="#FF6F00" />
        <polygon points="24,6 40,15.5 40,23.5 30,17.8 30,22 36,25.5 36,31.5 30,28 30,39 24,42.5" fill="#FFA800" />
      </svg>
    ),
  },
  pytorch: {
    name: "PyTorch",
    accent: "#EE4C2C",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path
          d="M32.8 15.8L29.6 19C32.2 21.8 32.1 26.2 29.3 29C26.4 31.9 21.6 31.9 18.7 29C15.8 26.1 15.8 21.4 18.7 18.5L24 13.2V7L15.4 15.6C10.7 20.3 10.7 27.9 15.4 32.6C20.1 37.3 27.9 37.3 32.6 32.6C37.2 28 37.3 20.5 32.8 15.8Z"
          fill="#EE4C2C"
        />
        <circle cx="29.5" cy="12.5" r="2.6" fill="#EE4C2C" />
      </svg>
    ),
  },
  fastapi: {
    name: "FastAPI",
    accent: "#009688",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <circle cx="24" cy="24" r="18.5" fill="#009688" />
        <polygon points="26,11 16,26 23,26 21,37 32,21 25,21" fill="#FFFFFF" />
      </svg>
    ),
  },
  openai: {
    name: "OpenAI / LLMs",
    accent: "#10A37F",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <circle cx="24" cy="24" r="18" fill="#064E3B" stroke="#10A37F" strokeWidth="2" />
        <g stroke="#34D399" strokeWidth="2.3" fill="none">
          <polygon points="24,11 35,17.5 35,30.5 24,37 13,30.5 13,17.5" />
          <polygon points="24,16.5 30.5,20.2 30.5,27.8 24,31.5 17.5,27.8 17.5,20.2" />
        </g>
        <circle cx="24" cy="24" r="2.5" fill="#6EE7B7" />
      </svg>
    ),
  },
  django: {
    name: "Django",
    accent: "#44B78B",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect
          x="7"
          y="7"
          width="34"
          height="34"
          rx="7"
          fill="#092E20"
          stroke="#44B78B"
          strokeWidth="2"
        />
        <text
          x="24"
          y="30"
          textAnchor="middle"
          fill="#44B78B"
          fontSize="17"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          dj
        </text>
      </svg>
    ),
  },
  dotnet: {
    name: ".NET",
    accent: "#7C3AED",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="6" y="10" width="36" height="28" rx="7" fill="#512BD4" />
        <text
          x="24"
          y="29"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="13.5"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          .NET
        </text>
      </svg>
    ),
  },
  csharp: {
    name: "C#",
    accent: "#9B4F96",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="24,5 40,14.5 40,33.5 24,43 8,33.5 8,14.5" fill="#68217A" />
        <polygon points="24,5 40,14.5 40,33.5 24,43" fill="#9B4F96" />
        <text
          x="24"
          y="30"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="16"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          C#
        </text>
      </svg>
    ),
  },
  vue: {
    name: "Vue.js",
    accent: "#41B883",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="6,10 13.5,10 24,28.5 34.5,10 42,10 24,41" fill="#41B883" />
        <polygon points="13.5,10 20,10 24,17 28,10 34.5,10 24,28.5" fill="#35495E" />
      </svg>
    ),
  },
  nuxt: {
    name: "Nuxt",
    accent: "#00DC82",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="5,36 18.5,12 32,36" fill="#00DC82" />
        <polygon points="20,36 31.5,16 43,36" fill="#00C16A" stroke="#18181c" strokeWidth="1.5" />
      </svg>
    ),
  },
  graphql: {
    name: "GraphQL",
    accent: "#E10098",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <g stroke="#E10098" strokeWidth="2.1" fill="none">
          <polygon points="24,7 38.7,15.5 38.7,32.5 24,41 9.3,32.5 9.3,15.5" />
          <polygon points="24,7 38.7,32.5 9.3,32.5" />
        </g>
        <circle cx="24" cy="7" r="3" fill="#E10098" />
        <circle cx="38.7" cy="15.5" r="3" fill="#E10098" />
        <circle cx="38.7" cy="32.5" r="3" fill="#E10098" />
        <circle cx="24" cy="41" r="3" fill="#E10098" />
        <circle cx="9.3" cy="32.5" r="3" fill="#E10098" />
        <circle cx="9.3" cy="15.5" r="3" fill="#E10098" />
      </svg>
    ),
  },
  docker: {
    name: "Docker",
    accent: "#2496ED",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <g fill="#60A5FA">
          <rect x="13" y="18" width="5" height="4.5" rx="0.8" />
          <rect x="19" y="18" width="5" height="4.5" rx="0.8" />
          <rect x="25" y="18" width="5" height="4.5" rx="0.8" />
          <rect x="19" y="12.5" width="5" height="4.5" rx="0.8" />
          <rect x="25" y="12.5" width="5" height="4.5" rx="0.8" />
        </g>
        <path
          d="M7 24.5H36C37.5 21 39.5 19.8 41.5 20.5C42.5 22 42 24.2 40.5 25.5C41.8 26.5 43.2 26 44 25.5C42 32.5 34.5 37.5 23.5 37.5C13.5 37.5 7 31.8 7 24.5Z"
          fill="#2496ED"
        />
      </svg>
    ),
  },
  aws: {
    name: "AWS",
    accent: "#FF9900",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <text
          x="24"
          y="25"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="14"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          AWS
        </text>
        <path
          d="M11 30C18 35.5 29 35.5 36.5 30.2"
          stroke="#FF9900"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        <polygon points="34,28.5 38.8,29.5 36.5,33.8" fill="#FF9900" />
      </svg>
    ),
  },
  redis: {
    name: "Redis",
    accent: "#EF4444",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="24,25 40,32 24,39 8,32" fill="#991B1B" />
        <polygon points="24,18.5 40,25.5 24,32.5 8,25.5" fill="#DC2626" />
        <polygon points="24,11 40,18 24,25 8,18" fill="#F87171" />
      </svg>
    ),
  },
  woocommerce: {
    name: "WooCommerce",
    accent: "#9B51E0",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="6" y="10" width="36" height="24" rx="7" fill="#7F54B3" />
        <polygon points="18,34 25,34 20,40" fill="#7F54B3" />
        <text
          x="24"
          y="27"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          WOO
        </text>
      </svg>
    ),
  },
  figma: {
    name: "Figma",
    accent: "#A259FF",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path d="M18.5 8H24V18.5H18.5C15.6 18.5 13.2 16.1 13.2 13.2C13.2 10.4 15.6 8 18.5 8Z" fill="#F24E1E" />
        <path d="M24 8H29.5C32.4 8 34.8 10.4 34.8 13.2C34.8 16.1 32.4 18.5 29.5 18.5H24V8Z" fill="#FF7262" />
        <path d="M18.5 18.5H24V29H18.5C15.6 29 13.2 26.6 13.2 23.7C13.2 20.9 15.6 18.5 18.5 18.5Z" fill="#A259FF" />
        <circle cx="29.4" cy="23.8" r="5.3" fill="#1ABCFE" />
        <path d="M18.5 29H24V34.2C24 37.1 21.6 39.5 18.7 39.5C15.8 39.5 13.2 37.1 13.2 34.2C13.2 31.4 15.6 29 18.5 29Z" fill="#0ACF83" />
      </svg>
    ),
  },
  adobexd: {
    name: "Adobe XD",
    accent: "#FF61F6",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="7" y="7" width="34" height="34" rx="8" fill="#470137" stroke="#FF61F6" strokeWidth="2" />
        <text
          x="24"
          y="30"
          textAnchor="middle"
          fill="#FF61F6"
          fontSize="16"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          Xd
        </text>
      </svg>
    ),
  },
  photoshop: {
    name: "Photoshop",
    accent: "#31A8FF",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="7" y="7" width="34" height="34" rx="8" fill="#001E36" stroke="#31A8FF" strokeWidth="2" />
        <text
          x="24"
          y="30"
          textAnchor="middle"
          fill="#31A8FF"
          fontSize="16"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          Ps
        </text>
      </svg>
    ),
  },
  illustrator: {
    name: "Illustrator",
    accent: "#FF9A00",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="7" y="7" width="34" height="34" rx="8" fill="#330000" stroke="#FF9A00" strokeWidth="2" />
        <text
          x="24"
          y="30"
          textAnchor="middle"
          fill="#FF9A00"
          fontSize="16"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          Ai
        </text>
      </svg>
    ),
  },
  webflow: {
    name: "Webflow",
    accent: "#146EF5",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="7" y="7" width="34" height="34" rx="8" fill="#146EF5" />
        <path
          d="M13 18L17.4 31H21L24 23.2L27 31H30.6L35 18H31.2L28.7 26L25.7 18H22.3L19.3 26L16.8 18H13Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  framer: {
    name: "Framer",
    accent: "#00AAFF",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="12,8 36,8 36,20 24,20" fill="#67E8F9" />
        <polygon points="12,20 24,20 36,32 12,32" fill="#00AAFF" />
        <polygon points="12,32 24,32 24,42" fill="#0055FF" />
      </svg>
    ),
  },
  ga4: {
    name: "Google Analytics",
    accent: "#F9AB00",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <circle cx="13" cy="35" r="4.5" fill="#E37400" />
        <rect x="20" y="21" width="8" height="18.5" rx="4" fill="#F9AB00" />
        <rect x="31" y="9" width="8" height="30.5" rx="4" fill="#FBBC04" />
      </svg>
    ),
  },
  "google-ads": {
    name: "Google Ads",
    accent: "#4285F4",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <path d="M10 34L22 11C23.4 8.4 26.8 8.4 28.2 11L34 22L22 38L10 34Z" fill="#FBBC04" />
        <path d="M25.2 11L38 35.2C39.2 37.5 37.5 40.2 34.8 40.2C32.7 40.2 31.2 39 30.2 37.2L19.5 17" fill="#4285F4" />
        <circle cx="14" cy="35.5" r="5" fill="#34A853" />
      </svg>
    ),
  },
  "search-console": {
    name: "Search Console",
    accent: "#34A853",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="8" y="9" width="32" height="30" rx="6" fill="#0F172A" stroke="#4285F4" strokeWidth="2" />
        <rect x="13" y="24" width="4.5" height="9" rx="1.5" fill="#EA4335" />
        <rect x="20" y="19" width="4.5" height="14" rx="1.5" fill="#FBBC04" />
        <rect x="27" y="14" width="4.5" height="19" rx="1.5" fill="#34A853" />
      </svg>
    ),
  },
  semrush: {
    name: "SEMrush",
    accent: "#FF642D",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <circle cx="29" cy="24" r="11" fill="#FF642D" />
        <circle cx="29" cy="24" r="5" fill="#FFFFFF" />
        <circle cx="30" cy="24" r="2.2" fill="#18181c" />
        <path d="M8 22H19M11 27H20M6 17H22" stroke="#FB923C" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    ),
  },
  ahrefs: {
    name: "Ahrefs",
    accent: "#FF8800",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="7" y="7" width="34" height="34" rx="8" fill="#2563EB" />
        <text
          x="24"
          y="33"
          textAnchor="middle"
          fill="#FF9F1C"
          fontSize="24"
          fontWeight="900"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          a
        </text>
      </svg>
    ),
  },
  "meta-ads": {
    name: "Meta Ads",
    accent: "#0081FB",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <defs>
          <linearGradient id="gtw-meta-grad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#0081FB" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <path
          d="M15 33C10.5 33 8 29.2 8 24.5C8 19.2 11.4 15 15.8 15C19.6 15 22.1 18.2 24 21.8C25.9 18.2 28.4 15 32.2 15C36.6 15 40 19.2 40 24.5C40 29.2 37.5 33 33 33C29.4 33 26.8 29.8 24 25.2C21.2 29.8 18.6 33 15 33Z"
          stroke="url(#gtw-meta-grad)"
          strokeWidth="3.8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  "linkedin-ads": {
    name: "LinkedIn Ads",
    accent: "#0A66C2",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="7" y="7" width="34" height="34" rx="7" fill="#0A66C2" />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="20"
          fontWeight="800"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          in
        </text>
      </svg>
    ),
  },
  hubspot: {
    name: "HubSpot",
    accent: "#FF7A59",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <circle cx="24" cy="25" r="7" stroke="#FF7A59" strokeWidth="3.2" fill="none" />
        <line x1="24" y1="18" x2="24" y2="11" stroke="#FF7A59" strokeWidth="2.8" />
        <circle cx="24" cy="10" r="3.2" fill="#FF7A59" />
        <line x1="30" y1="21" x2="36" y2="16" stroke="#FF7A59" strokeWidth="2.8" />
        <circle cx="37" cy="15" r="3.2" fill="#FF7A59" />
        <line x1="18" y1="29" x2="12" y2="34" stroke="#FF7A59" strokeWidth="2.8" />
        <circle cx="11" cy="35" r="3.2" fill="#FF7A59" />
      </svg>
    ),
  },
  gtm: {
    name: "Tag Manager",
    accent: "#4285F4",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="24,7 39,22 33,28 18,13" fill="#8AB4F8" />
        <polygon points="24,41 9,26 15,20 30,35" fill="#4285F4" />
        <polygon points="24,7 9,22 15,28 30,13" fill="#246FDB" />
        <circle cx="24" cy="35" r="4" fill="#8AB4F8" />
      </svg>
    ),
  },
  angular: {
    name: "Angular",
    accent: "#DD0031",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="24,6 40,12 37.5,33.5 24,42 10.5,33.5 8,12" fill="#DD0031" />
        <polygon points="24,6 40,12 37.5,33.5 24,42" fill="#C3002F" />
        <path d="M24 12L14 34H18.2L20.2 29H27.8L29.8 34H34L24 12ZM21.6 25.5L24 19.6L26.4 25.5H21.6Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  "rest-api": {
    name: "REST APIs",
    accent: "#38BDF8",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="6" y="10" width="36" height="28" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
        <path d="M16 19L11 24L16 29M32 19L37 24L32 29M26 17L22 31" stroke="#38BDF8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  magento: {
    name: "Magento",
    accent: "#EE672F",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="24,6 39,14.7 39,32 34.5,34.6 34.5,17.3 24,11.2 13.5,17.3 13.5,34.6 9,32 9,14.7" fill="#EE672F" />
        <polygon points="26.2,19 26.2,36.8 24,38.1 21.8,36.8 21.8,19 17.5,21.5 17.5,37.2 24,41 30.5,37.2 30.5,21.5" fill="#F27A3F" />
      </svg>
    ),
  },
  bigcommerce: {
    name: "BigCommerce",
    accent: "#34313F",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <polygon points="38,8 8,38 38,38" fill="#FFFFFF" />
        <polygon points="38,8 22,24 38,24" fill="#60A5FA" opacity="0.85" />
      </svg>
    ),
  },
  prestashop: {
    name: "PrestaShop",
    accent: "#DF0067",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <circle cx="24" cy="24" r="18" fill="#1F2937" stroke="#DF0067" strokeWidth="2.2" />
        <path d="M16 30C16 23 20 17 26.5 17C30.5 17 33 19.5 33 23C33 27 29.5 29.5 24 29.5H20V34H16V30ZM20 25.5H24.2C27.2 25.5 29 24.4 29 22.8C29 21.3 27.6 20.5 25.2 20.5C22 20.5 20 22.6 20 25.5Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  stripe: {
    name: "Payment Gateways",
    accent: "#635BFF",
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
        <rect x="6" y="11" width="36" height="26" rx="6" fill="#635BFF" />
        <rect x="6" y="17" width="36" height="5" fill="#1E1B4B" />
        <rect x="11" y="27" width="12" height="4" rx="1.5" fill="#A5B4FC" />
        <circle cx="34" cy="29" r="3.5" fill="#34D399" />
      </svg>
    ),
  },
};

export const DEFAULT_TECH_ITEMS = [
  "react",
  "nextjs",
  "nodejs",
  "typescript",
  "postgresql",
  "mysql",
  "mongodb",
  "html5",
  "css3",
  "tailwind",
  "flutter",
  "react-native",
  "laravel",
  "php",
  "wordpress",
  "shopify",
  "figma",
  "cloudflare",
];

function resolveTechEntry(item) {
  const normalizedKey =
    typeof item === "number" ? LEGACY_ID_TO_KEY[item] || "react" : item;
  const entry = TECH_CATALOG[normalizedKey] || TECH_CATALOG.react;
  return { key: normalizedKey, ...entry };
}

export default function ServiceTechStack({
  titlePrefix = "Tech",
  titleColored = "Stack",
  titleSuffix = "We Use",
  subtitle = "Production-proven languages, frameworks, and cloud infrastructure our engineers deploy cleanly across client builds.",
  items = DEFAULT_TECH_ITEMS,
  sectionClassName = "py-16 lg:py-20 px-6 lg:px-10 bg-black text-white",
}) {
  const resolved = (items && items.length > 0 ? items : DEFAULT_TECH_ITEMS).map(
    resolveTechEntry
  );

  return (
    <section className={sectionClassName}>
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-center">
            {titlePrefix?.trim() ? `${titlePrefix.trim()} ` : ""}
            <span className="text-[#b30d29]">{titleColored?.trim()}</span>
            {titleSuffix?.trim() ? ` ${titleSuffix.trim()}` : ""}
          </h2>
          {subtitle && (
            <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto mt-3 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
          {resolved.map((tech, idx) => (
            <div
              key={`${tech.key}-${idx}`}
              className="group bg-[#18181c] border border-white/10 rounded-2xl px-3 py-5 min-h-[126px] flex flex-col items-center justify-center gap-3 hover:border-white/25 hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-110"
                style={{
                  backgroundColor: `${tech.accent}1A`,
                  borderColor: `${tech.accent}40`,
                }}
              >
                {tech.renderIcon()}
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-200 group-hover:text-white text-center leading-tight">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
