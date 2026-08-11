const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, '../public/assets/images/service/app');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function createSvg({ title, subtitle, iconSvg, primaryColor, secondaryColor, type }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="50%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e293b" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#334155" stop-opacity="0.6"/>
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${primaryColor}"/>
      <stop offset="100%" stop-color="${secondaryColor}"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="15" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
    </pattern>
  </defs>

  <!-- Background Grid -->
  <rect width="800" height="500" fill="url(#bgGrad)"/>
  <rect width="800" height="500" fill="url(#grid)"/>

  <!-- Decorative Glowing Orbs -->
  <circle cx="150" cy="120" r="120" fill="${primaryColor}" opacity="0.15" filter="url(#glow)"/>
  <circle cx="650" cy="380" r="140" fill="${secondaryColor}" opacity="0.15" filter="url(#glow)"/>

  <!-- Main Card Graphic Container -->
  <rect x="50" y="40" width="700" height="420" rx="24" fill="url(#cardGrad)" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>

  <!-- Type Badge -->
  <rect x="90" y="70" width="160" height="32" rx="16" fill="url(#accentGrad)"/>
  <text x="170" y="91" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" text-anchor="middle" letter-spacing="1.5">${type.toUpperCase()}</text>

  <!-- Title & Subtitle -->
  <text x="90" y="145" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="32" font-weight="800">${title}</text>
  <text x="90" y="180" fill="#94a3b8" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="400">${subtitle}</text>

  <!-- Center Artwork Element -->
  <g transform="translate(480, 110)">
    <!-- Decorative Outer Ring -->
    <circle cx="120" cy="130" r="110" fill="none" stroke="url(#accentGrad)" stroke-width="2" stroke-dasharray="8 8" opacity="0.6"/>
    <circle cx="120" cy="130" r="90" fill="rgba(15, 23, 42, 0.7)" stroke="rgba(255, 255, 255, 0.1)" stroke-width="2"/>
    
    <!-- Central Icon -->
    <g transform="translate(60, 70)">
      ${iconSvg}
    </g>
  </g>

  <!-- Bottom Interactive Specs Pills -->
  <g transform="translate(90, 360)">
    <rect x="0" y="0" width="170" height="44" rx="12" fill="rgba(15, 23, 42, 0.6)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
    <circle cx="22" cy="22" r="6" fill="${primaryColor}"/>
    <text x="38" y="27" fill="#e2e8f0" font-family="system-ui, sans-serif" font-size="13" font-weight="600">High Performance</text>

    <rect x="185" y="0" width="160" height="44" rx="12" fill="rgba(15, 23, 42, 0.6)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
    <circle cx="207" cy="22" r="6" fill="${secondaryColor}"/>
    <text x="223" y="27" fill="#e2e8f0" font-family="system-ui, sans-serif" font-size="13" font-weight="600">Enterprise Ready</text>

    <rect x="360" y="0" width="160" height="44" rx="12" fill="rgba(15, 23, 42, 0.6)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
    <circle cx="382" cy="22" r="6" fill="#22c55e"/>
    <text x="398" y="27" fill="#e2e8f0" font-family="system-ui, sans-serif" font-size="13" font-weight="600">Secure Architecture</text>
  </g>
</svg>`;
}

const icons = {
  android: `<svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#3DDC84" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="3"/>
    <path d="M12 18h.01"/>
    <path d="M8 6h8"/>
  </svg>`,
  flutter: `<svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#02569B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14 2L2 14l4 4L22 4z"/>
    <path d="M14 14l4 4-6 6"/>
  </svg>`,
  ios: `<svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="3"/>
    <path d="M12 17v.01"/>
    <path d="M9 5h6"/>
  </svg>`,
  reactNative: `<svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#61DAFB" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(30 12 12)"/>
    <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(90 12 12)"/>
    <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(150 12 12)"/>
    <circle cx="12" cy="12" r="1.5" fill="#61DAFB"/>
  </svg>`,
  java: `<svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
    <line x1="6" y1="1" x2="6" y2="4"/>
    <line x1="10" y1="1" x2="10" y2="4"/>
    <line x1="14" y1="1" x2="14" y2="4"/>
  </svg>`,
  ml: `<svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/>
    <path d="M12 6v12"/>
    <path d="M6 12h12"/>
    <circle cx="12" cy="12" r="3" fill="#a855f7"/>
  </svg>`
};

const appConfigs = [
  {
    prefix: 'android',
    icon: icons.android,
    primaryColor: '#3DDC84',
    secondaryColor: '#10b981',
    pages: [
      { file: 'android-hero.png', title: 'Native Android Development', subtitle: 'Kotlin & Android Studio Architecture', type: 'Hero Overview' },
      { file: 'android-about1.png', title: 'Android System Architecture', subtitle: 'Material Design 3 & High Performance', type: 'Core Stack' },
      { file: 'android-about2.png', title: 'Multi-Device Optimization', subtitle: 'Phones, Tablets & Foldable Displays', type: 'Responsive' },
      { file: 'android-scalable.png', title: 'Scalable Android Solutions', subtitle: 'Play Store Security & Cloud Sync', type: 'Enterprise' },
    ]
  },
  {
    prefix: 'flutter',
    icon: icons.flutter,
    primaryColor: '#02569B',
    secondaryColor: '#0284c7',
    pages: [
      { file: 'flutter-hero.png', title: 'Flutter Cross-Platform Apps', subtitle: 'Google Dart & Expressive UI Widgets', type: 'Hero Overview' },
      { file: 'flutter-about1.png', title: 'Single Codebase Architecture', subtitle: 'iOS, Android & Web Unified Engine', type: 'Core Stack' },
      { file: 'flutter-about2.png', title: 'Custom Widget Library', subtitle: '60fps Rendering & State Management', type: 'UI Engineering' },
      { file: 'flutter-scalable.png', title: 'Scalable Flutter Backend', subtitle: 'Firebase & REST API Integrations', type: 'Enterprise' },
    ]
  },
  {
    prefix: 'ios',
    icon: icons.ios,
    primaryColor: '#38bdf8',
    secondaryColor: '#2563eb',
    pages: [
      { file: 'ios-hero.png', title: 'Native iOS App Development', subtitle: 'Swift & SwiftUI Engineering', type: 'Hero Overview' },
      { file: 'ios-about1.png', title: 'Apple Ecosystem Integration', subtitle: 'iPhone, iPad & Apple Watch Apps', type: 'Core Stack' },
      { file: 'ios-about2.png', title: 'Human Interface Design', subtitle: 'ProMotion 120Hz Fluid Interfaces', type: 'UI Engineering' },
      { file: 'ios-scalable.png', title: 'Enterprise iOS Security', subtitle: 'App Store Connect & iCloud Sync', type: 'Enterprise' },
    ]
  },
  {
    prefix: 'react-native',
    icon: icons.reactNative,
    primaryColor: '#61DAFB',
    secondaryColor: '#0284c7',
    pages: [
      { file: 'react-native-hero.png', title: 'React Native Mobile Apps', subtitle: 'JavaScript & Native Components', type: 'Hero Overview' },
      { file: 'react-native-about1.png', title: 'Fabric Native Bridge', subtitle: 'Shared Logic Across iOS & Android', type: 'Core Stack' },
      { file: 'react-native-about2.png', title: 'Interactive React Mobile UI', subtitle: 'Redux Toolkit & Motion Animations', type: 'UI Engineering' },
      { file: 'react-native-scalable.png', title: 'Scalable Mobile Architecture', subtitle: 'Push Notifications & Cloud APIs', type: 'Enterprise' },
    ]
  },
  {
    prefix: 'java',
    icon: icons.java,
    primaryColor: '#f97316',
    secondaryColor: '#ea580c',
    pages: [
      { file: 'java-hero.png', title: 'Java Mobile & Backend Services', subtitle: 'Spring Boot & Enterprise Security', type: 'Hero Overview' },
      { file: 'java-about1.png', title: 'Enterprise Java Architecture', subtitle: 'Multi-threaded Execution & JVM', type: 'Core Stack' },
      { file: 'java-about2.png', title: 'RESTful API Microservices', subtitle: 'High-Concurrency Transaction Engine', type: 'Backend API' },
      { file: 'java-scalable.png', title: 'Scalable Java Systems', subtitle: 'Database ORM & Cloud Resilience', type: 'Enterprise' },
    ]
  },
  {
    prefix: 'ml',
    icon: icons.ml,
    primaryColor: '#a855f7',
    secondaryColor: '#ec4899',
    pages: [
      { file: 'ml-hero.png', title: 'Mobile Machine Learning', subtitle: 'CoreML & TensorFlow Lite Integration', type: 'Hero Overview' },
      { file: 'ml-about1.png', title: 'On-Device AI Inference', subtitle: 'Computer Vision & Natural Language', type: 'Core Stack' },
      { file: 'ml-about2.png', title: 'Smart Predictive Systems', subtitle: 'Offline AI Processing & Low Latency', type: 'AI Engine' },
      { file: 'ml-scalable.png', title: 'Scalable AI Cloud Models', subtitle: 'Neural Model Pipeline & Edge Sync', type: 'Enterprise' },
    ]
  }
];

let count = 0;
for (const config of appConfigs) {
  for (const page of config.pages) {
    const svgContent = createSvg({
      title: page.title,
      subtitle: page.subtitle,
      iconSvg: config.icon,
      primaryColor: config.primaryColor,
      secondaryColor: config.secondaryColor,
      type: page.type
    });
    const filePath = path.join(outputDir, page.file);
    fs.writeFileSync(filePath, svgContent, 'utf8');
    count++;
  }
}

console.log(`Successfully generated ${count} app image files in ${outputDir}`);
