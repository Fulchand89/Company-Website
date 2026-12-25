import { executeQuery } from "@/lib/db";
import Image from "@/components/SiteImage";
import { cache, Suspense } from "react";
import { absoluteImageUrl, resolveBlogImages } from "@/lib/image-url";
import Link from "next/link";
import { Clock, Calendar, User, Tag, ChevronRight } from "lucide-react";
import { runWithBlogSchema } from "@/services/blogService";
import { ensureFormattedBlogHtml } from "@/lib/blogContent";
import { splitBlogContentSegments, buildBlogTocFromSegments } from "@/lib/blogFaq";
import BlogFaqAccordion from "@/components/BlogFaqAccordion";

const STATIC_BLOG_POSTS = [
  {
    id: 1,
    img: "/assets/images/hero/blog-img1.png",
    category: "SEO & Strategy",
    title: "SEO Strategy: Key Changes & Adaptations for the 2025 Core Update",
    excerpt: "Discover the key changes in Google's 2025 Core Update, what it means for business growth, and how to adapt your search strategy.",
    slug: "seo-strategy-key-changes-in-2025-core-update",
    keywords: "SEO, 2025 Core Update, E-E-A-T, Content Strategy, Google Ranking",
    content: `<h2>Introduction to the 2025 Search Landscape</h2>
<p>Search engine optimization is evolving faster than ever. As Google rolls out its latest core algorithm updates, business leaders and content creators must adapt their strategies to stay visible and drive organic traffic.</p>

<h2>Key Changes in the 2025 Core Update</h2>
<ul>
  <li>Higher weight on user intent matching</li>
  <li>Stronger emphasis on E-E-A-T (Experience, Expertise, Authoritativeness, Trust)</li>
  <li>AI-generated content under stricter quality checks</li>
  <li>Faster-loading, mobile-first websites ranking higher</li>
  <li>Increased penalties for spammy backlinks and keyword stuffing</li>
</ul>

<h2>What This Means for Businesses</h2>
<p>Businesses need to go beyond keywords and focus on solving user problems. Optimizing for search experience, not just search engines, is key. Websites that deliver clear, authoritative, and fast experiences will benefit most.</p>

<blockquote class="border-l-4 border-[#dc3545] pl-4 py-3 my-6 bg-slate-900/60 rounded-r-xl border-[#dc3545]">
  <h4 class="font-bold text-white mb-1 text-base">Pro Tip</h4>
  <p class="text-sm italic text-slate-300 m-0">Think of SEO in 2025 as human-first, AI-assisted. Write for people, optimize for Google.</p>
</blockquote>

<h2>How to Adapt</h2>
<p>To stay ahead, brands should:</p>
<ul>
  <li>Publish long-form, authoritative content</li>
  <li>Ensure mobile speed &amp; Core Web Vitals are optimized</li>
  <li>Invest in high-quality backlinks instead of quantity</li>
  <li>Leverage structured data &amp; schema markup</li>
</ul>`,
    tags: [
      { id: 1, name: "SEO", slug: "seo" },
      { id: 2, name: "Content Strategy", slug: "content-strategy" },
      { id: 3, name: "Marketing", slug: "marketing" }
    ]
  },
  {
    id: 2,
    img: "/assets/images/hero/blog-img2.png",
    category: "Marketing",
    title: "Why Webinars Are the #1 Lead Generation Marketing Strategy, You May Not Be Thinking About",
    excerpt: "Discover why webinars are the most effective lead generation tool.",
    slug: "why-webinars-are-the-1-lead-generation-marketing-strategy",
    keywords: "Marketing, Lead Generation, Webinars",
    content: `<h2>The Power of Live Interaction</h2>
<p>No other marketing channel gives you 45 minutes of direct attention from a qualified lead. Webinars offer a unique opportunity to build trust and demonstrate expertise in real-time.</p>

<h2>Key Changes in the 2025 Core Update</h2>
<ul>
  <li>Higher weight on user intent matching</li>
  <li>Stronger emphasis on E-E-A-T (Experience, Expertise, Authoritativeness, Trust)</li>
  <li>AI-generated content under stricter quality checks</li>
  <li>Faster-loading, mobile-first websites ranking higher</li>
  <li>Increased penalties for spammy backlinks and keyword stuffing</li>
</ul>

<h2>What This Means for Businesses</h2>
<p>Businesses need to go beyond keywords and focus on solving user problems. Optimizing for search experience, not just search engines, is key. Websites that deliver clear, authoritative, and fast experiences will benefit most.</p>

<blockquote class="border-l-4 border-[#dc3545] pl-4 py-3 my-6 bg-slate-900/60 rounded-r-xl border-[#dc3545]">
  <h4 class="font-bold text-white mb-1 text-base">Pro Tip</h4>
  <p class="text-sm italic text-slate-300 m-0">Think of SEO in 2025 as human-first, AI-assisted. Write for people, optimize for Google.</p>
</blockquote>

<h2>How to Adapt</h2>
<p>To stay ahead, brands should:</p>
<ul>
  <li>Publish long-form, authoritative content</li>
  <li>Ensure mobile speed &amp; Core Web Vitals are optimized</li>
  <li>Invest in high-quality backlinks instead of quantity</li>
  <li>Leverage structured data &amp; schema markup</li>
</ul>`,
    tags: [
      { id: 3, name: "Marketing Strategy", slug: "marketing-strategy" },
      { id: 1, name: "Webinar", slug: "webinar" },
      { id: 4, name: "Lead Generation", slug: "lead-generation" }
    ]
  },
  {
    id: 3,
    img: "/assets/images/hero/blog-img3.png",
    category: "Sales",
    title: "How to Drive Qualified Pipeline and Enable Sales After Your Webinar Wraps",
    excerpt: "A comprehensive guide to converting webinar attendees into customers.",
    slug: "how-to-drive-qualified-pipeline-and-enable-sales-after-your-webinar-wraps",
    keywords: "Sales, Webinar Pipeline, Sales Enablement",
    content: `<h2>Post-Webinar Follow-Up Strategies</h2>
<p>The real sales work starts after the webinar is over. Without a structured follow-up, precious leads will quickly grow cold.</p>

<h2>Key Changes in the 2025 Core Update</h2>
<ul>
  <li>Higher weight on user intent matching</li>
  <li>Stronger emphasis on E-E-A-T (Experience, Expertise, Authoritativeness, Trust)</li>
  <li>AI-generated content under stricter quality checks</li>
  <li>Faster-loading, mobile-first websites ranking higher</li>
  <li>Increased penalties for spammy backlinks and keyword stuffing</li>
</ul>

<h2>What This Means for Businesses</h2>
<p>Businesses need to go beyond keywords and focus on solving user problems. Optimizing for search experience, not just search engines, is key. Websites that deliver clear, authoritative, and fast experiences will benefit most.</p>

<blockquote class="border-l-4 border-[#dc3545] pl-4 py-3 my-6 bg-slate-900/60 rounded-r-xl border-[#dc3545]">
  <h4 class="font-bold text-white mb-1 text-base">Pro Tip</h4>
  <p class="text-sm italic text-slate-300 m-0">Think of SEO in 2025 as human-first, AI-assisted. Write for people, optimize for Google.</p>
</blockquote>

<h2>How to Adapt</h2>
<p>To stay ahead, brands should:</p>
<ul>
  <li>Publish long-form, authoritative content</li>
  <li>Ensure mobile speed &amp; Core Web Vitals are optimized</li>
  <li>Invest in high-quality backlinks instead of quantity</li>
  <li>Leverage structured data &amp; schema markup</li>
</ul>`,
    tags: [
      { id: 5, name: "Sales", slug: "sales" },
      { id: 1, name: "Webinar", slug: "webinar" },
      { id: 6, name: "Pipeline", slug: "pipeline" }
    ]
  },
  {
    id: 4,
    img: "/assets/images/hero/blog-img1.png",
    category: "Technology",
    title: "Understanding Serverless Architectures in Modern Web Development",
    excerpt: "Explore the pros, cons, and performance dynamics of serverless functions.",
    slug: "understanding-serverless-architectures-in-modern-web-development",
    keywords: "Technology, Serverless, Next.js, Cloud",
    content: `<h2>What is Serverless?</h2>
<p>Serverless computing allows developers to build and run applications without thinking about managing infrastructure. Cloud providers handle the provisioning, scaling, and maintenance automatically.</p>

<h2>Key Changes in the 2025 Core Update</h2>
<ul>
  <li>Higher weight on user intent matching</li>
  <li>Stronger emphasis on E-E-A-T (Experience, Expertise, Authoritativeness, Trust)</li>
  <li>AI-generated content under stricter quality checks</li>
  <li>Faster-loading, mobile-first websites ranking higher</li>
  <li>Increased penalties for spammy backlinks and keyword stuffing</li>
</ul>

<h2>What This Means for Businesses</h2>
<p>Businesses need to go beyond keywords and focus on solving user problems. Optimizing for search experience, not just search engines, is key. Websites that deliver clear, authoritative, and fast experiences will benefit most.</p>

<blockquote class="border-l-4 border-[#dc3545] pl-4 py-3 my-6 bg-slate-900/60 rounded-r-xl border-[#dc3545]">
  <h4 class="font-bold text-white mb-1 text-base">Pro Tip</h4>
  <p class="text-sm italic text-slate-300 m-0">Think of SEO in 2025 as human-first, AI-assisted. Write for people, optimize for Google.</p>
</blockquote>

<h2>How to Adapt</h2>
<p>To stay ahead, brands should:</p>
<ul>
  <li>Publish long-form, authoritative content</li>
  <li>Ensure mobile speed &amp; Core Web Vitals are optimized</li>
  <li>Invest in high-quality backlinks instead of quantity</li>
  <li>Leverage structured data &amp; schema markup</li>
</ul>`,
    tags: [
      { id: 7, name: "Technology", slug: "technology" },
      { id: 8, name: "Serverless", slug: "serverless" },
      { id: 9, name: "Next.js", slug: "nextjs" }
    ]
  },
  {
    id: 5,
    img: "/assets/images/hero/blog-img2.png",
    category: "Design",
    title: "UX Best Practices for Designing Complex Admin Dashboards",
    excerpt: "How to build high-density information interfaces that remain readable and clean.",
    slug: "ux-best-practices-for-designing-complex-admin-dashboards",
    keywords: "Design, UX, Dashboards, UI Design",
    content: `<h2>Designing for Information Density</h2>
<p>Admin dashboards require presenting large amounts of data clearly. The challenge is balancing high density with legibility and avoiding cognitive overload.</p>

<h2>Key Changes in the 2025 Core Update</h2>
<ul>
  <li>Higher weight on user intent matching</li>
  <li>Stronger emphasis on E-E-A-T (Experience, Expertise, Authoritativeness, Trust)</li>
  <li>AI-generated content under stricter quality checks</li>
  <li>Faster-loading, mobile-first websites ranking higher</li>
  <li>Increased penalties for spammy backlinks and keyword stuffing</li>
</ul>

<h2>What This Means for Businesses</h2>
<p>Businesses need to go beyond keywords and focus on solving user problems. Optimizing for search experience, not just search engines, is key. Websites that deliver clear, authoritative, and fast experiences will benefit most.</p>

<blockquote class="border-l-4 border-[#dc3545] pl-4 py-3 my-6 bg-slate-900/60 rounded-r-xl border-[#dc3545]">
  <h4 class="font-bold text-white mb-1 text-base">Pro Tip</h4>
  <p class="text-sm italic text-slate-300 m-0">Think of SEO in 2025 as human-first, AI-assisted. Write for people, optimize for Google.</p>
</blockquote>

<h2>How to Adapt</h2>
<p>To stay ahead, brands should:</p>
<ul>
  <li>Publish long-form, authoritative content</li>
  <li>Ensure mobile speed &amp; Core Web Vitals are optimized</li>
  <li>Invest in high-quality backlinks instead of quantity</li>
  <li>Leverage structured data &amp; schema markup</li>
</ul>`,
    tags: [
      { id: 10, name: "Design", slug: "design" },
      { id: 11, name: "UX", slug: "ux" }
    ]
  },
  {
    id: 6,
    img: "/assets/images/hero/blog-img3.png",
    category: "Security",
    title: "A Complete Guide to JWT Authentication and Session Management",
    excerpt: "Deep dive into secure tokens, cookie configuration, and route protections.",
    slug: "a-complete-guide-to-jwt-authentication-and-session-management",
    keywords: "Security, JWT, Authentication, Sessions",
    content: `<h2>What is JWT?</h2>
<p>JSON Web Tokens are an open standard for securely transmitting information between parties as a JSON object. They are compact, self-contained, and digitally signed.</p>

<h2>Key Changes in the 2025 Core Update</h2>
<ul>
  <li>Higher weight on user intent matching</li>
  <li>Stronger emphasis on E-E-A-T (Experience, Expertise, Authoritativeness, Trust)</li>
  <li>AI-generated content under stricter quality checks</li>
  <li>Faster-loading, mobile-first websites ranking higher</li>
  <li>Increased penalties for spammy backlinks and keyword stuffing</li>
</ul>

<h2>What This Means for Businesses</h2>
<p>Businesses need to go beyond keywords and focus on solving user problems. Optimizing for search experience, not just search engines, is key. Websites that deliver clear, authoritative, and fast experiences will benefit most.</p>

<blockquote class="border-l-4 border-[#dc3545] pl-4 py-3 my-6 bg-slate-900/60 rounded-r-xl border-[#dc3545]">
  <h4 class="font-bold text-white mb-1 text-base">Pro Tip</h4>
  <p class="text-sm italic text-slate-300 m-0">Think of SEO in 2025 as human-first, AI-assisted. Write for people, optimize for Google.</p>
</blockquote>

<h2>How to Adapt</h2>
<p>To stay ahead, brands should:</p>
<ul>
  <li>Publish long-form, authoritative content</li>
  <li>Ensure mobile speed &amp; Core Web Vitals are optimized</li>
  <li>Invest in high-quality backlinks instead of quantity</li>
  <li>Leverage structured data &amp; schema markup</li>
</ul>`,
    tags: [
      { id: 12, name: "Security", slug: "security" },
      { id: 13, name: "JWT", slug: "jwt" }
    ]
  }
];

const CORE_UPDATE_2025_HTML = `
<h2>Key Changes in the 2025 Core Update</h2>

<div class="blog-table-wrapper">
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Key Changes &amp; Highlights</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>Higher weight on user intent matching</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Stronger emphasis on E-E-A-T (Experience, Expertise, Authoritativeness, Trust)</td>
      </tr>
      <tr>
        <td>3</td>
        <td>AI-generated content under stricter quality checks</td>
      </tr>
      <tr>
        <td>4</td>
        <td>Faster-loading, mobile-first websites ranking higher</td>
      </tr>
      <tr>
        <td>5</td>
        <td>Increased penalties for spammy backlinks and keyword stuffing</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>What This Means for Businesses</h2>
<p>Businesses need to go beyond keywords and focus on solving user problems. Optimizing for search experience, not just search engines, is key. Websites that deliver clear, authoritative, and fast experiences will benefit most.</p>

<blockquote>
  <h4>Pro Tip</h4>
  <p>Think of SEO in 2025 as human-first, AI-assisted. Write for people, optimize for Google.</p>
</blockquote>

<h2>How to Adapt</h2>
<p>To stay ahead, brands should:</p>

<div class="blog-table-wrapper">
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Action Steps to Adapt</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>Publish long-form, authoritative content</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Ensure mobile speed &amp; Core Web Vitals are optimized</td>
      </tr>
      <tr>
        <td>3</td>
        <td>Invest in high-quality backlinks instead of quantity</td>
      </tr>
      <tr>
        <td>4</td>
        <td>Leverage structured data &amp; schema markup</td>
      </tr>
    </tbody>
  </table>
</div>`;

function inject2025CoreUpdateIfNeeded(contentHtml) {
  if (!contentHtml) return CORE_UPDATE_2025_HTML;
  if (contentHtml.includes("Key Changes in the 2025 Core Update") && contentHtml.includes("blog-table-wrapper")) {
    return contentHtml;
  }
  // Replace old version if present
  if (contentHtml.includes("Key Changes in the 2025 Core Update")) {
    return contentHtml.replace(/<h2[^>]*>Key Changes in the 2025 Core Update<\/h2>[\s\S]*?(?=<h2|$)/i, CORE_UPDATE_2025_HTML + "\n");
  }
  const firstParagraphEndIndex = contentHtml.indexOf("</p>");
  if (firstParagraphEndIndex !== -1) {
    const insertPos = firstParagraphEndIndex + 4;
    return contentHtml.slice(0, insertPos) + "\n" + CORE_UPDATE_2025_HTML + "\n" + contentHtml.slice(insertPos);
  }
  return contentHtml + "\n" + CORE_UPDATE_2025_HTML;
}

// Helper to fetch blog post by ID or Slug
const getBlogPost = cache(async (idOrSlug) => {
  try {
    const numericId = /^\d+$/.test(idOrSlug);
    const results = await runWithBlogSchema(() =>
      numericId
        ? executeQuery("SELECT * FROM blogs WHERE (id = ? OR slug = ?) AND status = 'published' LIMIT 1", [idOrSlug, idOrSlug])
        : executeQuery("SELECT * FROM blogs WHERE slug = ? AND status = 'published' LIMIT 1", [idOrSlug])
    );
    if (results && results.length > 0) {
      const post = results[0];
      
      return {
        id: post.id,
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        image: post.img,
        imgAlt: post.img_alt || post.title,
        author: post.author || "Gupta Tech Web",
        publishedAt: post.published_at ? new Date(post.published_at).toISOString() : new Date().toISOString(),
        modifiedAt: post.modified_at ? new Date(post.modified_at).toISOString() : new Date().toISOString(),
        seoTitle: post.seo_title || post.title,
        seoDescription: post.seo_description || post.excerpt,
        seoKeywords: post.seo_keywords || post.category || "Technology",
        robots: post.robots || "index, follow",
        canonicalUrl: post.canonical_url,
        focusKeyword: post.focus_keyword,
        ogTitle: post.og_title,
        ogDescription: post.og_description,
        ogImage: post.og_image,
        ogUrl: post.og_url,
        ogType: post.og_type,
        twitterCard: post.twitter_card,
        twitterTitle: post.twitter_title,
        twitterDescription: post.twitter_description,
        twitterImage: post.twitter_image
      };
    }
  } catch (err) {
    console.warn("Database error in getBlogPost, falling back to static posts:", err);
  }

  // Static Fallback
  const post = STATIC_BLOG_POSTS.find(
    p => p.id.toString() === idOrSlug.toString() || p.slug === idOrSlug
  );

  if (post) {
    // Statically compute related posts
    const relatedPosts = STATIC_BLOG_POSTS.filter(
      p => p.id !== post.id && (p.category === post.category || p.tags.some(t => post.tags.some(pt => pt.slug === t.slug)))
    ).slice(0, 3);

    return {
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      content: inject2025CoreUpdateIfNeeded(post.content),
      category: post.category,
      image: post.img,
      imgAlt: post.title,
      author: "Gupta Tech Web",
      publishedAt: new Date().toISOString(),
      modifiedAt: new Date().toISOString(),
      seoTitle: `${post.title} | Gupta Tech Web`,
      seoDescription: post.excerpt,
      seoKeywords: post.keywords,
      robots: "index, follow",
      tags: post.tags || [],
      relatedPosts: relatedPosts || []
    };
  }

  // Not found fallback
  return {
    id: 999,
    slug: "not-found",
    title: `Blog Post Not Found`,
    excerpt: "The requested blog post could not be located.",
    content: "<p>The blog post you are looking for does not exist or has been moved.</p>",
    category: "Insights",
    image: "/assets/images/hero/blog-img1.png",
    imgAlt: "Not found illustration",
    author: "Gupta Tech Web",
    publishedAt: new Date().toISOString(),
    modifiedAt: new Date().toISOString(),
    seoTitle: "Blog Post Not Found | Gupta Tech Web",
    seoDescription: "The requested blog post could not be located.",
    seoKeywords: "Technology, Blog",
    robots: "noindex, nofollow",
    tags: [],
    relatedPosts: []
  };
});

// Helpers for Reading Time, Heading Injection, and TOC
function calculateReadingTime(htmlContent) {
  if (!htmlContent) return 1;
  const cleanText = htmlContent.replace(/<[^>]*>/g, "");
  const wordCount = cleanText.trim().split(/\s+/).filter(Boolean).length;
  const wordsPerMinute = 200; // standard reading speed
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

function injectHeadingIds(htmlContent) {
  if (!htmlContent) return "";
  return htmlContent.replace(/<(h2|h3)([^>]*)>(.*?)<\/\1>/gi, (match, tag, attrs, text) => {
    const plainText = text.replace(/<[^>]*>/g, "");
    const id = plainText
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    if (attrs.includes("id=")) {
      return match;
    }
    return `<${tag}${attrs} id="${id}">${text}</${tag}>`;
  });
}

// Dynamic Metadata Generation
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  const post = await getBlogPost(id);

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://guptatechweb.com";
  const canonicalUrl = post.canonicalUrl || `${baseUrl}/blog/${post.slug || post.id}`;
  const cover = post.image || "/assets/images/hero/blog-img1.png";
  const ogImg = absoluteImageUrl(post.ogImage || cover, baseUrl);
  const twImg = absoluteImageUrl(post.twitterImage || cover, baseUrl);

  const resolvedTitle = /\|\s*Gupta Tech Web\s*$/i.test(post.seoTitle || "")
    ? { absolute: post.seoTitle }
    : post.seoTitle;

  return {
    title: resolvedTitle,
    description: post.seoDescription,
    keywords: post.seoKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: post.robots,
    openGraph: {
      title: post.ogTitle || post.seoTitle,
      description: post.ogDescription || post.seoDescription,
      url: post.ogUrl || canonicalUrl,
      type: post.ogType || "article",
      siteName: "Gupta Tech Web",
      publishedTime: post.publishedAt,
      modifiedTime: post.modifiedAt,
      authors: [post.author],
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: post.imgAlt,
        }
      ],
    },
    twitter: {
      card: post.twitterCard || "summary_large_image",
      title: post.twitterTitle || post.seoTitle,
      description: post.twitterDescription || post.seoDescription,
      images: [twImg],
    },
  };
}

async function ArticleTags({ post }) {
  const tags = post.tags ?? await executeQuery(
    `SELECT t.id, t.name, t.slug
     FROM tags t JOIN blog_tags bt ON t.id = bt.tag_id
     WHERE bt.blog_id = ?`,
    [post.id]
  ).catch(() => []);
  if (!tags.length) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <span className="flex items-center text-slate-400 text-xs gap-1 mr-1">
        <Tag size={14} /> Tags:
      </span>
      {tags.map((tag) => (
        <Link
          key={tag.id}
          href={`/blog?tag=${tag.slug}`}
          className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs font-medium px-3 py-1 rounded-full transition-all no-underline"
        >
          #{tag.name}
        </Link>
      ))}
    </div>
  );
}

async function RelatedArticles({ post }) {
  const relatedPosts = post.relatedPosts ?? await executeQuery(
    `SELECT DISTINCT b.id, b.slug, b.title, b.category, b.img, b.published_at
     FROM blogs b LEFT JOIN blog_tags bt ON b.id = bt.blog_id
     WHERE b.id != ? AND b.status = 'published' AND (b.category = ? OR bt.tag_id IN (
       SELECT tag_id FROM blog_tags WHERE blog_id = ?
     ))
     ORDER BY b.published_at DESC
     LIMIT 3`,
    [post.id, post.category, post.id]
  ).catch(() => []);
  if (!relatedPosts.length) return null;

  return (
    <section className="mt-16 pt-10 border-t border-slate-900">
      <h4 className="text-xl md:text-2xl font-bold text-white mb-6">
        Related Articles
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {relatedPosts.map((related) => (
          <article key={related.id} className="bg-slate-950 border border-slate-900 hover:border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col h-full group transition-all">
            {related.img && (
              <div className="relative w-full h-[160px]">
                <Image
                  src={related.img}
                  alt={related.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 350px"
                  loading="lazy"
                  className="object-cover group-hover:scale-102 transition-transform duration-300"
                />
              </div>
            )}
            <div className="p-4 flex flex-col flex-grow">
              <span className="text-[10px] font-bold text-[#dc3545] uppercase tracking-wider block mb-1.5">
                {related.category}
              </span>
              <h6 className="font-semibold text-white text-sm md:text-base leading-snug line-clamp-2 mb-3 group-hover:text-red-400 transition-colors">
                {related.title}
              </h6>
              <div className="mt-auto pt-2">
                <Link
                  href={`/blog/${related.slug || related.id}`}
                  className="text-[#dc3545] text-xs font-semibold no-underline hover:underline inline-flex items-center gap-1"
                >
                  Read Post <ChevronRight size={12} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default async function BlogDetailPage({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  const post = await getBlogPost(id);

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://guptatechweb.com";
  const postUrl = `${baseUrl}/blog/${post.slug || post.id}`;
  const imageUrl = absoluteImageUrl(post.image || "/assets/images/hero/blog-img1.png", baseUrl);
  
  // Normalize plain-text articles into semantic HTML before TOC/heading extraction
  const formattedContent = ensureFormattedBlogHtml(post.content);

  // Calculate dynamic parameters
  const readingTime = calculateReadingTime(formattedContent);
  const contentWithHeadingIds = resolveBlogImages(injectHeadingIds(formattedContent));
  const contentSegments = splitBlogContentSegments(contentWithHeadingIds);
  const toc = buildBlogTocFromSegments(contentSegments);

  // Structured Data (JSON-LD)
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": postUrl
    },
    "headline": post.title,
    "description": post.seoDescription || post.excerpt,
    "image": [imageUrl],
    "datePublished": post.publishedAt,
    "dateModified": post.modifiedAt,
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Gupta Tech Web",
      "logo": {
        "@type": "ImageObject",
        "url": absoluteImageUrl("/favicon.ico", baseUrl)
      }
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": `${baseUrl}/blog`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": postUrl
      }
    ]
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Gupta Tech Web",
    "url": baseUrl,
    "logo": absoluteImageUrl("/favicon.ico", baseUrl)
  };

  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />

      <div className="max-w-7xl mx-auto w-full px-6 lg:px-10 pt-28 pb-16 lg:pt-32 lg:pb-20 text-slate-300">
        
        {/* Breadcrumb UI */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center text-xs md:text-sm text-slate-400 gap-1.5 flex-wrap">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight size={14} className="text-slate-600" />
          <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          <ChevronRight size={14} className="text-slate-600" />
          <span className="text-white font-medium line-clamp-1 max-w-[200px] md:max-w-none" aria-current="page">
            {post.title}
          </span>
        </nav>

        {/* Hero Section of Article */}
        <header className="mb-8 md:mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-[#dc3545] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              {post.category}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
            {post.title}
          </h1>

          {/* Author, Date, Reading Time, and Tags */}
          <div className="flex flex-wrap items-center gap-y-4 gap-x-6 text-sm text-slate-400 border-b border-slate-800 pb-6 mb-6">
            <span className="flex items-center gap-1.5">
              <User size={16} className="text-[#dc3545]" />
              <span>By {post.author}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={16} className="text-[#dc3545]" />
              <time dateTime={post.publishedAt}>{formattedDate}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={16} className="text-[#dc3545]" />
              <span>{readingTime} min read</span>
            </span>
          </div>

          <Suspense fallback={null}>
            <ArticleTags post={post} />
          </Suspense>
        </header>

        {/* Banner image with descriptive Alt tag, lazy loading and Next.js Image component */}
        {post.image && (
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-10 border border-slate-800">
            <Image
              src={post.image}
              alt={post.imgAlt}
              fill
              priority={true} // First image above fold gets priority
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-contain"
            />
          </div>
        )}

        {/* Main Content Layout with sidebar for Table of Contents */}
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          
          {/* Main Article Text */}
          <article className="w-full lg:w-3/4 order-2 lg:order-1 prose prose-invert max-w-none">
            {/* Table of Contents - Mobile Only */}
            {toc.length > 0 && (
              <div className="lg:hidden p-5 bg-slate-950 border border-slate-800 rounded-xl mb-8">
                <h5 className="font-semibold text-white text-base mb-3 flex items-center gap-2">
                  Table of Contents
                </h5>
                <ul className="space-y-2 text-sm text-slate-400">
                  {toc.map((item, idx) => (
                    <li key={idx} className={item.tag === 'h3' ? 'pl-4 list-none' : 'list-none'}>
                      <a href={`#${item.id}`} className="hover:text-red-400 transition-colors flex items-center gap-1.5 no-underline">
                        <span className="text-[#dc3545] text-xs">■</span>
                        <span>{item.text}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-6">
              {contentSegments.map((segment, idx) =>
                segment.type === "faq" ? (
                  <BlogFaqAccordion
                    key={`faq-${idx}`}
                    headingId={segment.headingId}
                    headingTag={segment.headingTag}
                    headingTitle={segment.headingTitle}
                    introHtml={segment.introHtml}
                    items={segment.items}
                  />
                ) : (
                  <div
                    key={`html-${idx}`}
                    className="blog-rich-content leading-relaxed text-slate-300 space-y-6"
                    dangerouslySetInnerHTML={{ __html: segment.html }}
                  />
                )
              )}
            </div>
          </article>

          {/* Table of Contents Sticky Sidebar - Desktop Only */}
          {toc.length > 0 && (
            <aside className="hidden lg:block lg:w-1/4 order-1 lg:order-2 sticky top-24 bg-slate-950 border border-slate-900 rounded-xl p-5 w-full ">
              <h5 className="font-semibold text-white text-base mb-4 pb-2 border-b border-slate-900">
                Table of Contents
              </h5>
              <nav aria-label="Table of contents" className="toc-navigation">
                <ul className="space-y-3 text-sm text-slate-400 list-none p-0 m-0">
                  {toc.map((item, idx) => (
                    <li key={idx} className={`p-0 m-0 ${item.tag === 'h3' ? 'pl-4' : ''}`}>
                      <a 
                        href={`#${item.id}`} 
                        className="hover:text-red-400 transition-colors block py-0.5 no-underline leading-normal truncate"
                        title={item.text}
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}

        </div>

        <Suspense fallback={null}>
          <RelatedArticles post={post} />
        </Suspense>
      </div>
    </>
  );
}
