export const metadata = {
  title: "DOT NET Web Development Services",
  description: "Enterprise ASP.NET Core and C# web application development, Azure cloud microservices, and legacy .NET modernization.",
  alternates: {
    canonical: "https://guptatechweb.com/service/web/dotnet",
  },
  openGraph: {
    title: "DOT NET Web Development Services | Gupta Tech Web",
    description: "Enterprise ASP.NET Core and C# web application development, Azure cloud microservices, and legacy .NET modernization.",
    url: "https://guptatechweb.com/service/web/dotnet",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DOT NET Web Development Services | Gupta Tech Web",
    description: "Enterprise ASP.NET Core and C# web application development, Azure cloud microservices, and legacy .NET modernization.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  "Cross-platform .NET 8/9 architecture running seamlessly on Windows and Linux cloud servers.",
  "ASP.NET Core Web API layer engineered for high-throughput REST and gRPC microservices.",
  "Entity Framework Core ORM for type-safe, high-performance database interactions.",
  "Enterprise security integration with OAuth2, OpenID Connect, and Azure Active Directory (Entra ID).",
];

const steps = [
  {
    num: "01",
    title: "Enterprise Architecture Planning",
    bullets: ["C# solution structure design", "Entity Framework data specs", "Azure Cloud architecture"],
  },
  {
    num: "02",
    title: "ASP.NET Core & API Engineering",
    bullets: ["Clean Onion / DDD architecture", "Dependency injection setup", "RESTful & gRPC endpoints"],
  },
  {
    num: "03",
    title: "Azure Cloud Integration",
    bullets: ["Azure Key Vault security", "Azure App Service / AKS setup", "SQL Server query tuning"],
  },
  {
    num: "04",
    title: "CI/CD & Compliance Launch",
    bullets: ["Azure DevOps pipelines", "SonarQube code analysis", "Production cutover & monitoring"],
  },
];

const servicesList = [
  "ASP.NET Core Web Application Development",
  "Enterprise C# Microservices Architecture",
  "Azure Cloud Native Migration",
  "ASP.NET Web API & gRPC Integration",
  "Legacy .NET Framework to .NET 8 Upgrades",
  "Entity Framework Core Query Optimization",
  "Blazor Web Application Engineering",
  "Enterprise .NET Support & SLA Retainers",
];

const whyItems = [
  {
    title: "Certified Microsoft Developers",
    desc: "Our engineers possess extensive expertise in C#, ASP.NET Core, Entity Framework, and Microsoft Azure cloud services.",
  },
  {
    title: "Bank-Grade Enterprise Security",
    desc: "We integrate OAuth2, Entra ID (Azure AD), role-based access control, and encrypted key vault secrets.",
  },
  {
    title: "High-Throughput Microservices",
    desc: "We build scalable, cloud-native .NET microservices capable of handling millions of enterprise data requests.",
  },
];

const faqs = [
  {
    q: "Why choose ASP.NET Core for enterprise web applications?",
    a: "ASP.NET Core delivers top-tier performance, cross-platform capability (Linux/Windows), strong C# typing, built-in dependency injection, and native Microsoft Azure integration.",
  },
  {
    q: "What is the difference between legacy .NET Framework and modern .NET 8/9?",
    a: "Modern .NET 8/9 is cross-platform, modular, open-source, and significantly faster than legacy .NET Framework 4.x, offering dramatic performance improvements and lower cloud hosting costs.",
  },
  {
    q: "Can you migrate legacy ASP.NET Web Forms or MVC apps to .NET 8?",
    a: "Yes, we refactor legacy ASP.NET Web Forms and MVC applications to modern ASP.NET Core Web APIs and clean frontends, modernizing data access layers and authorization.",
  },
  {
    q: "How do you deploy .NET web applications to the cloud?",
    a: "We containerize .NET applications using Docker and deploy them to Azure App Service, Azure Kubernetes Service (AKS), or AWS ECS using automated Azure DevOps / GitHub Actions pipelines.",
  },
  {
    q: "Does .NET integrate well with single-page frontend frameworks like React or Angular?",
    a: "Yes, ASP.NET Core Web APIs act as a high-speed backend for React, Vue, or Angular frontends, exchanging lightweight JSON data securely.",
  },
  {
    q: "How is security handled in enterprise .NET applications?",
    a: "We implement Azure Active Directory / Entra ID authentication, Data Protection APIs, anti-forgery tokens, role-based access control (RBAC), and HTTPS certificate pinning.",
  },
];

export default function DotNetDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="Enterprise "
      heroTitleColored="ASP.NET Core & C#"
      heroTitleSuffix=" Development"
      heroDesc1="Build enterprise-grade, high-performance web applications and cloud microservices using Microsoft ASP.NET Core and C#. We engineer secure, cross-platform .NET solutions integrated with Azure, Entity Framework Core, and Active Directory."
      heroDesc2="Our certified Microsoft developers deliver robust software solutions built for multi-tenant scalability, fault tolerance, and strict compliance."
      heroImage="/assets/images/service/app/java-hero.jpg"
      aboutTitlePrefix="Enterprise Web Solutions Powered By "
      aboutTitleColored="Microsoft .NET"
      aboutTitleSuffix=""
      aboutDesc1="ASP.NET Core is engineered for enterprise performance. We leverage C# and .NET 8/9 to build mission-critical web applications that execute with extreme speed and reliability."
      aboutDesc2="Our .NET team creates modular backends, REST APIs, and microservices that integrate smoothly with Microsoft Azure and modern frontend client applications."
      aboutImage1="/assets/images/service/web/backend-architecture-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      features={features}
      steps={steps}
      servicesTitlePrefix="Services Provided by Our "
      servicesTitleColored=".NET Developers"
      servicesTitleSuffix=""
      servicesDesc="Discover our specialized ASP.NET Core and C# software engineering capabilities."
      servicesList={servicesList}
      scalableTitleLine1="Enterprise-Grade"
      scalableTitleLine2="ASP.NET Core Systems"
      scalableTitleLine3="& Azure Cloud Microservices"
      scalableImage="/assets/images/service/web/web-scalable-dark.jpg"
      whyChooseTitlePrefix="Why Partner With "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix=" for .NET"
      whyChooseDesc="We bring deep Microsoft technology stack expertise, enterprise software architecture, and rigorous quality assurance."
      whyItems={whyItems}
      whyRightTitle="High-Performance .NET Architecture"
      whyRightDesc1="Our .NET solutions follow Domain-Driven Design (DDD) to cleanly isolate business logic from database infrastructure."
      whyRightDesc2="We automate testing and deployment using Azure DevOps pipelines to maintain rapid, reliable release cycles."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our .NET"
      techStackTitleSuffix=" Stack"
      techLogos={[
        "dotnet",
        "csharp",
        "postgresql",
        "mysql",
        "react",
        "typescript",
        "html5",
        "css3",
        "tailwind",
        "docker",
        "aws",
        "cloudflare",
      ]}
      faqDesc="Get answers to technical and architecture questions regarding ASP.NET Core and C# enterprise web development."
      faqs={faqs}
      bannerTitle="Engineer Enterprise Web Software With ASP.NET Core"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
