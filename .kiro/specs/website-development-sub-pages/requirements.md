# Requirements: Website Development Sub-Pages

## Overview

Create 9 unique, technology-specific sub-pages under `/service/web/` in the existing Next.js project, plus clean up the main `/service/web/page.js` to be a proper "Website Development Overview" page. All pages follow the exact same layout/component structure as the existing `page.js` but with fully unique, service-specific content for each technology.

## Requirements

### 1. Sub-Page Creation

**1.1** Create a `page.js` file inside each of the following new directories:
- `src/app/service/web/laravel/`
- `src/app/service/web/wordpress/`
- `src/app/service/web/shopify/`
- `src/app/service/web/python/`
- `src/app/service/web/react/`
- `src/app/service/web/php/`
- `src/app/service/web/dotnet/`
- `src/app/service/web/mern/`
- `src/app/service/web/vue/`

**1.2** Each sub-page must follow the exact same 9-section layout as `/service/web/page.js`:
1. Hero section (background image, title, description, hero image)
2. "What is [Technology]" section (image + description + key features/benefits)
3. "How We Work" section (4 process step cards)
4. "Services" grid (8 pill cards)
5. "Powerful & Scalable" section (heading + image)
6. "Why Choose Gupta Tech Web" section (3 left items + 1 dark right card)
7. Tech Stack grid (18 tech logo icons)
8. FAQ accordion (6 questions)
9. "Strategic Services" CTA banner

**1.3** No layout, styling, CSS classes, colors, animation, or responsive behavior may be changed on any page.

**1.4** All component structure (JSX elements, className attributes, Image props, Link tags) must be preserved exactly as-is from the template.

### 2. Content Uniqueness

**2.1** Every section on every page must have content specific to that technology service. No two pages may share the same hero title, services list, process steps, features, why-choose items, or FAQ questions/answers.

**2.2** Hero section content requirements per page:
- `laravel`: "Laravel Development" hero title, description about MVC framework, API development, enterprise PHP applications
- `wordpress`: "WordPress Development" hero title, description about CMS, themes, plugins, content-driven websites
- `shopify`: "Shopify Development" hero title, description about e-commerce stores, Shopify themes, apps
- `python`: "Python Web Development" hero title, description about Django/Flask, data-driven apps, APIs
- `react`: "React.js Development" hero title, description about SPA, component-based UI, dynamic front-ends
- `php`: "PHP Development" hero title, description about server-side scripting, custom PHP applications
- `dotnet`: "DOT NET Development" hero title, description about C#, enterprise applications, Microsoft stack
- `mern`: "MERN Stack Development" hero title, description about MongoDB, Express, React, Node.js full-stack
- `vue`: "Vue.js Development" hero title, description about progressive JavaScript framework, reactive UIs

**2.3** Services grid (8 cards) must list service types unique to that technology. Examples:
- Laravel: API Development, Laravel E-Commerce, Laravel CMS, SaaS Applications, etc.
- WordPress: WordPress Theme Development, WooCommerce Setup, Plugin Development, etc.
- Shopify: Custom Theme Development, Shopify App Development, Shopify Plus Migration, etc.

**2.4** "How We Work" process steps (4 cards with bullets) must reflect that technology's actual development workflow.

**2.5** "Why Choose Gupta Tech Web" items (3 left + 1 dark card) must include strengths relevant to that specific technology.

**2.6** FAQ section must contain 6 questions and answers unique to each technology — no question may appear on more than one page.

### 3. Image Assets

**3.1** Hero image: use `/assets/images/service/e-commerce1.png` through `e-commerce5.png` across pages (cycle through them).

**3.2** Section 2 images: use `e-commerce2.png` and `e-commerce3.png` (or cycle as available).

**3.3** Section 5 image: use `e-commerce4.png` or `e-commerce5.png`.

**3.4** Tech stack section: use `/assets/images/service/tech1.png` through `tech18.png` (all 18 icons on every page — the tech stack grid is decorative and consistent).

**3.5** CTA banner: use `/assets/images/service/bottom-bg.png` (same across all pages).

### 4. Main Page Cleanup (`/service/web/page.js`)

**4.1** Replace all repeated/placeholder content (duplicate "E-Commerce Application Development" items, generic bullets) with content appropriate for a "Website Development Overview" page.

**4.2** Hero title should be "Professional Website Development in India" (or similar overview-level title).

**4.3** Services grid should list 8 distinct website development service categories (not repeated text).

**4.4** Process steps should reflect a general web development lifecycle.

**4.5** Why Choose items should be about Gupta Tech Web's overall web development capabilities.

**4.6** FAQs should cover general website development questions (the existing FAQs in page.js are already good — keep them or refine).

### 5. Layout Files

**5.1** Each new sub-page directory must have a `layout.js` file with appropriate `metadata` (title, description, canonical URL) specific to that technology and page.

**5.2** The layout must export a `ServiceWebSubLayout` component (or appropriately named) that includes a breadcrumb JSON-LD schema with 4 levels: Home → Services → Website Development → [Technology Name].

### 6. Technical Constraints

**6.1** All files must use `"use client"` directive (matching the template pattern).

**6.2** The `FaqItem` accordion component must be re-implemented in each page file (copy from template) — do not create shared components.

**6.3** All data arrays (`steps`, `features`, `servicesList`, `whyItems`, `faqs`, `techLogos`) must be defined as module-level constants above the page component.

**6.4** JavaScript only — no TypeScript.

**6.5** Image `alt` text must be descriptive and specific to the technology on each page.
