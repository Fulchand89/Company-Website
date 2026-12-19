const COMPANY_IMG = "/uploads/portfolio/gtw-company-website-showcase.jpg";
const HRMS_IMG = "/uploads/portfolio/gtw-hrms-platform-showcase.jpg";
const TABULA_IMG = "/uploads/portfolio/gtw-tabula-workspace-showcase.jpg";

export const DEFAULT_PORTFOLIO_PROJECTS = [
  {
    id: 1,
    slug: "company-website",
    title: "Company Website",
    category: "Website",
    short_description:
      "Official corporate web platform for Gupta Tech Web showcasing full-stack web engineering, mobile app development, UI/UX design, digital marketing services, dynamic blog CMS, and client inquiry workflows.",
    full_description: `<h2>Project Overview</h2>
<p>The Gupta Tech Web Company Website serves as the central digital storefront and client engagement portal for our IT solutions, custom software development, mobile engineering, and digital marketing services.</p>
<h3>Key Capabilities</h3>
<ul>
  <li>Responsive, high-contrast UI/UX designed for service discovery across desktop and mobile viewports</li>
  <li>Dynamic CMS management for blogs, portfolio case studies, team profiles, client testimonials, and job openings</li>
  <li>Integrated contact, hire-developer, and career application workflows with instant database persistence and email alerts</li>
  <li>Search-engine-optimized metadata, structured JSON-LD schema, and environment-driven asset delivery</li>
</ul>`,
    image: COMPANY_IMG,
    image_alt: "Company Website - Gupta Tech Web Corporate Platform",
    hero_image: COMPANY_IMG,
    client_name: "Gupta Tech Web",
    client_location: "Indore, India",
    industry: "IT Solutions & Software Services",
    development_time: "6 Weeks",
    target_audience:
      "Startups, SMEs, and enterprises looking for custom web, mobile, and digital marketing solutions.",
    deliverables: [
      {
        id: 1,
        number: "01",
        title: "UI/UX & Brand System",
        description:
          "Designed a responsive multi-page corporate experience pairing dark obsidian sections with clean readable service layouts.",
        image: COMPANY_IMG,
      },
      {
        id: 2,
        number: "02",
        title: "Full-Stack Next.js & Admin CMS",
        description:
          "Engineered complete admin management for portfolio projects, blogs with rich formatting, careers, team members, and client leads.",
        image: COMPANY_IMG,
      },
      {
        id: 3,
        number: "03",
        title: "Performance & Technical SEO",
        description:
          "Implemented structured JSON-LD schema, optimized image delivery, fast route prefetching, and dynamic OpenGraph metadata.",
        image: COMPANY_IMG,
      },
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "MySQL", "Node.js", "SEO"],
    gallery: [COMPANY_IMG],
    project_url: "https://guptatechweb.com/",
    status: "published",
    featured: true,
    display_order: 1,
    seo_title: "Company Website - Gupta Tech Web | Portfolio Case Study",
    seo_description:
      "Corporate digital platform for Gupta Tech Web featuring service showcases, dynamic portfolio & blog CMS, careers portal, and client inquiry flows.",
    seo_keywords: "Company Website, Gupta Tech Web, Next.js Web Development, Corporate Portal",
    robots: "index, follow",
  },
  {
    id: 2,
    slug: "hrms",
    title: "HRMS",
    category: "Applications",
    short_description:
      "Centralized Human Resource Management System (HRMS) built to streamline employee records, attendance tracking, leave approvals, and payroll operations through a unified web portal.",
    full_description: `<h2>Project Overview</h2>
<p>HRMS (Human Resource Management System) is a centralized web application designed for HR administrators, managers, and employees to manage day-to-day workforce operations efficiently in one portal.</p>
<h3>Core Modules</h3>
<ul>
  <li>Structured employee directory with department, designation, and onboarding profile management</li>
  <li>Daily attendance monitoring, check-in tracking, and operational status summaries</li>
  <li>Leave request submission and multi-level approval workflows for HR teams and managers</li>
  <li>Payroll processing visibility and role-based access controls for administrative security</li>
</ul>`,
    image: HRMS_IMG,
    image_alt: "HRMS - Human Resource Management System Web Portal",
    hero_image: HRMS_IMG,
    client_name: "Gupta Tech Web",
    client_location: "India",
    industry: "Enterprise HR & Workforce Management",
    development_time: "3 Months",
    target_audience:
      "HR teams, team leads, and growing organizations managing employee operations and payroll.",
    deliverables: [
      {
        id: 1,
        number: "01",
        title: "Enterprise Dashboard UI/UX",
        description:
          "Crafted a clean executive workspace with quick KPI summaries, intuitive sidebar navigation, and searchable employee records.",
        image: HRMS_IMG,
      },
      {
        id: 2,
        number: "02",
        title: "Employee & Attendance Engine",
        description:
          "Implemented centralized staff management alongside real-time attendance summaries and daily check-in tracking.",
        image: HRMS_IMG,
      },
      {
        id: 3,
        number: "03",
        title: "Leave & Payroll Workflows",
        description:
          "Built structured leave approval flows and organized payroll overview reporting with role-based permissions.",
        image: HRMS_IMG,
      },
    ],
    technologies: ["React", "Node.js", "MySQL", "Tailwind CSS", "REST API"],
    gallery: [HRMS_IMG],
    project_url: "https://hrmanagement.guptatechweb.com/",
    status: "published",
    featured: true,
    display_order: 2,
    seo_title: "HRMS - Human Resource Management System | Gupta Tech Web",
    seo_description:
      "Enterprise HRMS web portal designed to simplify employee management, attendance tracking, leave requests, and payroll workflows.",
    seo_keywords: "HRMS, HR Management System, Employee Portal, Attendance Tracking, Payroll Management",
    robots: "index, follow",
  },
  {
    id: 3,
    slug: "tabula",
    title: "Tabula",
    category: "Applications",
    short_description:
      "Modern cloud-deployed web application built for structured workspace management, organized data views, interactive filtering, and collaborative workflow visibility.",
    full_description: `<h2>Project Overview</h2>
<p>Tabula is a clean, high-responsiveness web application deployed on cloud infrastructure to help teams organize structured workflows, track deliverables, and inspect key metrics from a streamlined interface.</p>
<h3>Key Features</h3>
<ul>
  <li>Structured workspace views designed for clear visibility across deliverables, statuses, and priorities</li>
  <li>Fast interactive filtering and clean visual hierarchy tailored for daily operational productivity</li>
  <li>Responsive modern frontend architecture built for instant page responsiveness across devices</li>
  <li>Automated cloud deployment pipeline hosted on Vercel for reliable global uptime</li>
</ul>`,
    image: TABULA_IMG,
    image_alt: "Tabula - Cloud Workspace Web Application",
    hero_image: TABULA_IMG,
    client_name: "Gupta Tech Web",
    client_location: "Global",
    industry: "SaaS & Productivity Software",
    development_time: "2 Months",
    target_audience:
      "Product teams, project coordinators, and organizations seeking structured operational visibility.",
    deliverables: [
      {
        id: 1,
        number: "01",
        title: "Product Interface Design",
        description:
          "Designed a clean, clutter-free workspace UI emphasizing quick scanning of status tags, priorities, and key metrics.",
        image: TABULA_IMG,
      },
      {
        id: 2,
        number: "02",
        title: "Interactive Frontend Application",
        description:
          "Built responsive component views with fast state updates, category filters, and modular workspace layouts.",
        image: TABULA_IMG,
      },
      {
        id: 3,
        number: "03",
        title: "Vercel Cloud Deployment",
        description:
          "Configured fast edge-cached cloud delivery for instant load speed and smooth cross-device compatibility.",
        image: TABULA_IMG,
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    gallery: [TABULA_IMG],
    project_url: "https://tabula-tau-eosin.vercel.app/",
    status: "published",
    featured: true,
    display_order: 3,
    seo_title: "Tabula - Web Application Case Study | Gupta Tech Web",
    seo_description:
      "Cloud-hosted SaaS web application built for structured workspace boards, workflow visibility, and fast team collaboration.",
    seo_keywords: "Tabula, Web Application, Next.js, SaaS Workspace, Gupta Tech Web",
    robots: "index, follow",
  },
];

function matchesCategory(projectCategory, filterCategory) {
  if (!filterCategory || filterCategory === "all") return true;
  const projCat = String(projectCategory || "").toLowerCase();
  const lower = String(filterCategory).toLowerCase();
  if (lower === "web" || lower === "website") return projCat === "website" || projCat.includes("web");
  if (lower === "mobile" || lower === "applications") {
    return projCat === "applications" || projCat.includes("app") || projCat.includes("mobile");
  }
  if (lower === "marketing" || lower === "digitalmarketing" || lower === "digital-marketing") {
    return projCat.includes("market") || projCat.includes("digital");
  }
  return projCat === lower || projCat.includes(lower);
}

/**
 * Returns a DB-compatible public portfolio API payload using default projects when MySQL is unavailable.
 */
export function getDefaultPublicProjectsResponse({ category = "all", page = 1, limit = 20 } = {}) {
  const filtered = DEFAULT_PORTFOLIO_PROJECTS.filter((p) => matchesCategory(p.category, category));
  const offset = (page - 1) * limit;
  const sliced = filtered.slice(offset, offset + limit);
  const total = filtered.length;

  return {
    data: sliced.map((item, idx) => ({
      id: item.id,
      num: String(offset + idx + 1).padStart(2, "0"),
      title: item.title,
      slug: item.slug,
      category: item.category,
      img: item.image,
      text: item.short_description,
      fullDescription: item.full_description,
      client: item.client_name,
      projectUrl: item.project_url,
      status: item.status,
      featured: item.featured,
      href: `/portfolio/${item.slug}`,
    })),
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    },
    categories: Array.from(
      new Set(
        published
          .map((item) => String(item.category || "").trim())
          .filter(Boolean)
      )
    ).map((cat) => ({
      name: cat,
      slug: cat.toLowerCase().replace(/[^a-z0-9]/g, ""),
    })),
  };
}

/**
 * Resolves a default portfolio case study by slug or numeric ID when MySQL is unavailable.
 */
export function getDefaultProjectBySlugOrId(slugOrId) {
  const needle = String(slugOrId || "").trim().toLowerCase();
  if (!needle) return null;

  const found = DEFAULT_PORTFOLIO_PROJECTS.find(
    (p) => p.slug.toLowerCase() === needle || String(p.id) === needle
  );
  if (!found) return null;

  const relatedItems = DEFAULT_PORTFOLIO_PROJECTS
    .filter((p) => p.id !== found.id)
    .slice(0, 3)
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      category: p.category,
      image: p.image,
    }));

  return {
    id: found.id,
    slug: found.slug,
    title: found.title,
    category: found.category,
    shortDescription: found.short_description,
    fullDescription: found.full_description,
    image: found.image,
    imageAlt: found.image_alt,
    heroImage: found.hero_image,
    clientName: found.client_name,
    clientLocation: found.client_location,
    industry: found.industry,
    developmentTime: found.development_time,
    targetAudience: found.target_audience,
    deliverables: found.deliverables,
    technologies: found.technologies,
    gallery: found.gallery,
    projectUrl: found.project_url,
    status: found.status,
    featured: found.featured,
    seoTitle: found.seo_title,
    seoDescription: found.seo_description,
    seoKeywords: found.seo_keywords,
    robots: found.robots,
    canonicalUrl: "",
    relatedItems,
  };
}
