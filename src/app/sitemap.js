import { executeQuery } from "@/lib/db";
import { ensureSchema } from "@/services/blogService";
import { ensureSchema as ensurePortfolioSchema } from "@/services/portfolioService";
import { DEFAULT_PORTFOLIO_PROJECTS } from "@/lib/portfolioDefaults";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://guptatechweb.com").replace(/\/+$/, "");

  // Static routes in the system
  const staticRoutes = [
    "",
    "/about",
    "/portfolio",
    "/testimonial",
    "/careers",
    "/find-developer",
    "/contact",
    "/service",
    "/service/app",
    "/service/app/flutter",
    "/service/app/android",
    "/service/app/ios",
    "/service/app/react-native",
    "/service/app/machine-learning",
    "/service/app/java",
    "/service/web",
    "/service/web/react",
    "/service/web/vue",
    "/service/web/angular",
    "/service/web/nextjs",
    "/service/web/nodejs",
    "/service/web/expressjs",
    "/service/web/php",
    "/service/web/python",
    "/service/web/rest-apis",
    "/service/web/laravel",
    "/service/web/dotnet",
    "/service/web/mern",
    "/service/web/wordpress",
    "/service/web/shopify",
    "/service/web/woocommerce",
    "/service/web/magento",
    "/service/web/bigcommerce",
    "/service/web/prestashop",
    "/service/ui-ux",
    "/service/ui-ux/website-design",
    "/service/ui-ux/application-design",
    "/service/ui-ux/responsive-design",
    "/service/digital-marketing",
    "/industry",
    "/industry/e-commerce",
    "/industry/fintech-application",
    "/industry/healthcare",
    "/industry/realestate",
    "/industry/restaurant",
    "/industry/retail",
    "/industry/social-media-platform",
    "/industry/supply-chain",
    "/industry/travel",
    "/industry/tutor",
    "/blog",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic blog routes mapping
  let dynamicRoutes = [];
  try {
    await ensureSchema();
    const blogs = await executeQuery("SELECT id, slug, modified_at FROM blogs WHERE status = 'published'");
    if (blogs && blogs.length > 0) {
      dynamicRoutes = blogs.map((post) => ({
        url: `${baseUrl}/blog/${post.slug || post.id}`,
        lastModified: post.modified_at ? new Date(post.modified_at).toISOString() : new Date().toISOString(),
        changeFrequency: "weekly",
        priority: 0.6,
      }));
    }
  } catch (err) {
    console.warn("Sitemap DB fetch failed, falling back to static list:", err);
  }

  // Fallback if DB query was empty/failed
  if (dynamicRoutes.length === 0) {
    const staticSlugs = [
      "8-creative-ways-to-repurpose-your-webinar-content",
      "why-webinars-are-the-1-lead-generation-marketing-strategy",
      "how-to-drive-qualified-pipeline-and-enable-sales-after-your-webinar-wraps",
      "understanding-serverless-architectures-in-modern-web-development",
      "ux-best-practices-for-designing-complex-admin-dashboards",
      "a-complete-guide-to-jwt-authentication-and-session-management"
    ];
    dynamicRoutes = staticSlugs.map((slug) => ({
      url: `${baseUrl}/blog/${slug}`,
      lastModified: new Date().toISOString(),
      changeFrequency: "weekly",
      priority: 0.6,
    }));
  }

  // Dynamic portfolio routes mapping
  let portfolioRoutes = [];
  try {
    await ensurePortfolioSchema();
    const projects = await executeQuery("SELECT id, slug, updated_at FROM portfolio WHERE status = 'published'");
    if (projects && projects.length > 0) {
      portfolioRoutes = projects.map((proj) => ({
        url: `${baseUrl}/portfolio/${proj.slug || proj.id}`,
        lastModified: proj.updated_at ? new Date(proj.updated_at).toISOString() : new Date().toISOString(),
        changeFrequency: "weekly",
        priority: 0.7,
      }));
    }
  } catch (err) {
    console.warn("Sitemap portfolio DB fetch failed, falling back to default projects:", err);
  }

  if (portfolioRoutes.length === 0) {
    portfolioRoutes = DEFAULT_PORTFOLIO_PROJECTS.map((proj) => ({
      url: `${baseUrl}/portfolio/${proj.slug || proj.id}`,
      lastModified: new Date().toISOString(),
      changeFrequency: "weekly",
      priority: 0.7,
    }));
  }

  return [...staticRoutes, ...portfolioRoutes, ...dynamicRoutes];
}

