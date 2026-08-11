# Design: Website Development Sub-Pages

## Architecture

This feature is purely a content and file-creation task. No new components, APIs, database changes, or routing configuration is needed. Next.js App Router automatically handles routing from directory structure.

## File Structure

```
src/app/service/web/
├── page.js                    (existing — update content only)
├── layout.js                  (existing — no change)
├── laravel/
│   ├── layout.js              (new)
│   └── page.js                (new)
├── wordpress/
│   ├── layout.js              (new)
│   └── page.js                (new)
├── shopify/
│   ├── layout.js              (new)
│   └── page.js                (new)
├── python/
│   ├── layout.js              (new)
│   └── page.js                (new)
├── react/
│   ├── layout.js              (new)
│   └── page.js                (new)
├── php/
│   ├── layout.js              (new)
│   └── page.js                (new)
├── dotnet/
│   ├── layout.js              (new)
│   └── page.js                (new)
├── mern/
│   ├── layout.js              (new)
│   └── page.js                (new)
└── vue/
    ├── layout.js              (new)
    └── page.js                (new)
```

## Page Template Structure

Each `page.js` follows this exact structure from the existing template:

```javascript
"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Data constants (module-level)
const steps = [...];       // 4 process step objects {num, title, bullets[]}
const features = [...];    // 4 feature bullet strings
const servicesList = [...]; // 8 service name strings
const whyItems = [...];    // 3 why-choose objects {title, desc}
const techLogos = [1..18]; // static array
const faqs = [...];        // 6 FAQ objects {q, a}

// FaqItem accordion component (copy verbatim)
function FaqItem({ faq }) { ... }

// Page component
export default function [TechnologyName]Page() {
  return (
    <>
      {/* 1. Hero */}
      {/* 2. What Is + Features */}
      {/* 3. How We Work */}
      {/* 4. Services Grid */}
      {/* 5. Powerful & Scalable */}
      {/* 6. Why Choose */}
      {/* 7. Tech Stack */}
      {/* 8. FAQ */}
      {/* 9. CTA Banner */}
    </>
  );
}
```

## Layout Template Structure

Each `layout.js` follows the existing web layout pattern:

```javascript
export const metadata = {
  title: "[Technology] Development Services | Gupta Tech Web",
  description: "...",
  alternates: { canonical: "https://guptatechweb.com/service/web/[slug]" },
  openGraph: { ... },
  twitter: { ... },
};

export default function ServiceWeb[Technology]Layout({ children }) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://guptatechweb.com" },
      { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://guptatechweb.com/service" },
      { "@type": "ListItem", "position": 3, "name": "Website Development", "item": "https://guptatechweb.com/service/web" },
      { "@type": "ListItem", "position": 4, "name": "[Technology] Development", "item": "https://guptatechweb.com/service/web/[slug]" },
    ]
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  );
}
```

## Content Strategy Per Page

### Image Assignment
| Page | Hero Image | Section 2 Images | Section 5 Image |
|------|-----------|-----------------|----------------|
| laravel | e-commerce1.png | e-commerce2.png / e-commerce3.png | e-commerce4.png |
| wordpress | e-commerce2.png | e-commerce3.png / e-commerce1.png | e-commerce5.png |
| shopify | e-commerce3.png | e-commerce1.png / e-commerce2.png | e-commerce4.png |
| python | e-commerce4.png | e-commerce2.png / e-commerce3.png | e-commerce5.png |
| react | e-commerce5.png | e-commerce1.png / e-commerce3.png | e-commerce4.png |
| php | e-commerce1.png | e-commerce2.png / e-commerce4.png | e-commerce5.png |
| dotnet | e-commerce2.png | e-commerce3.png / e-commerce5.png | e-commerce4.png |
| mern | e-commerce3.png | e-commerce1.png / e-commerce4.png | e-commerce5.png |
| vue | e-commerce4.png | e-commerce2.png / e-commerce5.png | e-commerce3.png |

### Unique Content Highlights Per Technology

**Laravel** — Focus: MVC architecture, Eloquent ORM, REST API, SaaS, enterprise-grade PHP
- Services: Laravel API Development, Laravel E-Commerce, SaaS Platform, CMS Development, Multi-Tenant Apps, Headless Backend, Laravel Upgrade, Admin Dashboard
- Process: Discovery & Planning → Database Architecture → Backend Development → API & Testing
- Why: Expert Laravel architects, Eloquent & query optimization, 100+ Laravel projects, Artisan automation

**WordPress** — Focus: CMS, content workflows, WooCommerce, themes, plugins
- Services: Custom Theme Development, WooCommerce Store Setup, Plugin Development, WordPress SEO, Headless WordPress, Blog Setup, Multisite Network, Performance Optimization
- Process: Requirement Analysis → Theme/Plugin Design → Development & Integration → Testing & Launch
- Why: 50+ WordPress experts, custom plugin authorship, WooCommerce certified, ongoing maintenance

**Shopify** — Focus: e-commerce, conversion, Shopify Plus, apps, themes
- Services: Custom Shopify Theme, Shopify Plus Development, App Development, Store Migration, Shopify SEO, Checkout Customization, Product Catalog Setup, Headless Shopify
- Process: Store Strategy → Theme Design → Development & Apps → Launch & Optimization
- Why: Certified Shopify Partners, high-conversion UX, app ecosystem expertise, store speed optimization

**Python** — Focus: Django, Flask, FastAPI, data-heavy apps, REST/GraphQL APIs
- Services: Django Web Application, Flask API Service, FastAPI Microservice, Data Dashboard, Admin Panel, REST API, ML Model Integration, Python Automation
- Process: Requirement Scoping → Architecture Design → Development & Testing → Deployment
- Why: Python-first developers, async & performance, data pipeline integration, clean Pythonic code

**React** — Focus: SPA, dynamic UI, component reuse, React ecosystem
- Services: SPA Development, React Dashboard, Component Library, Next.js Website, React PWA, Custom Hooks, React Migration, Headless CMS Frontend
- Process: UX Wireframing → Component Architecture → Development & State Management → Testing & Deploy
- Why: React specialists, reusable component systems, performance profiling, state management expertise

**PHP** — Focus: Custom PHP, legacy modernization, bare-metal server-side
- Services: Custom PHP Application, PHP REST API, Legacy Code Modernization, PHP CMS, MVC Application, PHP E-Commerce, Admin Panel, PHP Microservices
- Process: Requirements Analysis → Database Design → Server-Side Development → QA & Deployment
- Why: 10+ years PHP experience, secure coding practices, custom MVC frameworks, legacy migration

**DOT NET** — Focus: C#, ASP.NET, enterprise, Microsoft Azure, Windows apps
- Services: ASP.NET Web Application, .NET API Development, Blazor App, Azure Cloud Integration, Enterprise Portal, .NET Microservices, ERP Integration, WCF/REST Migration
- Process: Enterprise Discovery → Solution Architecture → Development & Integration → Enterprise Testing & Launch
- Why: Microsoft-certified .NET developers, Azure expertise, enterprise security, Active Directory integration

**MERN** — Focus: MongoDB, Express.js, React, Node.js full-stack JavaScript
- Services: Full-Stack Web App, MERN API Development, Real-Time App (Socket.io), MERN Admin Panel, MongoDB Migration, React SPA + Node API, SaaS MERN App, Microservices
- Process: System Architecture → Database & API Design → Full-Stack Development → Testing & CI/CD
- Why: End-to-end JavaScript expertise, unified codebase, real-time capability, cloud-native deployments

**Vue** — Focus: Vue 3, Nuxt.js, reactive UI, component system, SPA/SSR
- Services: Vue 3 SPA, Nuxt.js SSR App, Vue Component Library, Vue Dashboard, Headless CMS with Vue, Vue PWA, Vue Migration, Vue Admin Panel
- Process: Component Planning → UI Architecture → Development & Vuex/Pinia State → Testing & Deployment
- Why: Vue 3 Composition API experts, Nuxt.js SSR/SSG, reactive performance, clean template design

## Main Page (`/service/web/page.js`) Cleanup

Replace all placeholder/repeated content:
- Hero: "Professional Website Development in India" with overview description
- Section 2: "What is a Website" overview, not e-commerce specific
- Services: 8 distinct service types (Custom Website, E-Commerce, CMS, Web App, API Development, Maintenance, Migration, PWA)
- Process steps: general web development lifecycle (Discovery, Design, Development, Launch)
- Why Choose: overall company strengths (Full-Stack expertise, On-Time Delivery, Post-Launch Support, Agile Process)
- FAQs: keep existing quality FAQs, update hero text to remove "E-commerce" references
