export const metadata = {
  title: "WooCommerce Development Services for Online Stores",
  description:
    "Get WooCommerce development services to create powerful online stores with custom features, secure payments, and smooth user experience.",
  keywords: [
    "ecommerce website development",
    "ecommerce website development company",
    "woocommerce development services",
    "woocommerce development",
    "ecommerce website development in india",
    "woocommerce website development",
    "woocommerce store development",
    "woocommerce plugin development",
  ],
  alternates: {
    canonical: "https://guptatechweb.com/service/web/woocommerce",
  },
  openGraph: {
    title: "WooCommerce Development Services for Online Stores | Gupta Tech Web",
    description:
      "Get WooCommerce development services to create powerful online stores with custom features, secure payments, and smooth user experience.",
    url: "https://guptatechweb.com/service/web/woocommerce",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WooCommerce Development Services for Online Stores | Gupta Tech Web",
    description:
      "Get WooCommerce development services to create powerful online stores with custom features, secure payments, and smooth user experience.",
  },
};

import ServiceAppDetailPage from "@/components/ServiceAppDetailPage";

const features = [
  {
    title: "Easy Store Management",
    desc: "WooCommerce offers a simple dashboard to manage products, orders, and customers efficiently, making it easier to handle daily ecommerce operations without technical complexity.",
  },
  {
    title: "Secure Payment Integration",
    desc: "It supports multiple payment gateways with secure processing, allowing businesses to offer safe and reliable transactions that build customer trust.",
  },
  {
    title: "Mobile Responsive Design",
    desc: "WooCommerce ensures your ecommerce website performs smoothly across all devices, helping you reach mobile users and improve overall accessibility.",
  },
  {
    title: "Customization Flexibility",
    desc: "With a wide range of themes and plugins, WooCommerce allows you to customize your online store according to your business needs and brand identity.",
  },
  {
    title: "SEO-Friendly Structure",
    desc: "Built on WordPress, WooCommerce supports SEO best practices, helping your ecommerce website rank better on search engines and attract organic traffic.",
  },
];

const steps = [
  {
    num: "01",
    title: "Storefront & Catalog Planning",
    bullets: ["Category & SKU hierarchy", "User journey mapping", "Checkout funnel design"],
  },
  {
    num: "02",
    title: "Custom WooCommerce Build",
    bullets: ["Responsive theme styling", "Cart & checkout flows", "Custom plugin development"],
  },
  {
    num: "03",
    title: "Payment & ERP Sync",
    bullets: ["Razorpay / Stripe gateways", "Shipping & tax automation", "Inventory & CRM integration"],
  },
  {
    num: "04",
    title: "Speed Optimization & Launch",
    bullets: ["Caching & database tuning", "Mobile UX testing", "SEO & go-live cutover"],
  },
];

const servicesList = [
  {
    title: "WooCommerce Website Development",
    desc: "We build fully functional ecommerce websites using WooCommerce, ensuring smooth navigation, responsive design, and a structured product layout that enhances user experience and supports business goals.",
  },
  {
    title: "WooCommerce Store Development",
    desc: "From concept to launch, we develop complete ecommerce stores with essential features like product categories, cart systems, and checkout processes that support efficient online selling.",
  },
  {
    title: "WooCommerce Customization",
    desc: "We customize WooCommerce websites to match your brand identity, business model, and customer expectations, ensuring your ecommerce website stands out in a competitive market.",
  },
  {
    title: "WooCommerce Plugin Development",
    desc: "Enhance your website functionality with custom WooCommerce plugins designed to add specific features, improve performance, and support unique business requirements.",
  },
  {
    title: "WooCommerce Store Setup",
    desc: "We handle complete store setup including product uploads, payment integration, and configuration, helping you launch your ecommerce website without technical complexity.",
  },
  {
    title: "WooCommerce Optimization",
    desc: "Our team improves website speed, performance, and user experience to ensure your ecommerce store runs efficiently and delivers better engagement and conversions.",
  },
];

const whyItems = [
  {
    title: "Conversion-Focused Store UX",
    desc: "We craft intuitive product filtering, friction-free carts, and streamlined checkouts engineered to maximize store revenue.",
  },
  {
    title: "Custom WordPress & PHP Engineering",
    desc: "From custom WooCommerce extensions to bespoke theme styling, we build clean stores tailored to your business model.",
  },
  {
    title: "Fast Performance & SEO Structure",
    desc: "We optimize SQL queries, caching, and WordPress metadata so your online store ranks higher and loads rapidly on mobile.",
  },
];

const faqs = [
  {
    q: "Why Choose Gupta Tech Web for WooCommerce Development Services?",
    a: "Gupta Tech Web focuses on delivering reliable ecommerce website development solutions using WooCommerce. Our team ensures every website is built with attention to performance, user experience, and business requirements, helping you establish a strong online presence.",
  },
  {
    q: "What is ecommerce website development?",
    a: "Ecommerce website development involves creating an online platform where businesses can showcase products, manage inventory, and process customer orders with secure payment systems.",
  },
  {
    q: "Is WooCommerce suitable for ecommerce websites?",
    a: "Yes, WooCommerce is a powerful platform for ecommerce website development. It offers flexibility, easy management, and a wide range of features to support different business types.",
  },
  {
    q: "How long does it take to build an ecommerce website?",
    a: "The timeline depends on project complexity, features, and customization needs. A standard ecommerce website can take a few weeks, while advanced projects may require more time.",
  },
  {
    q: "Can I upgrade my existing website to WooCommerce?",
    a: "Yes, existing websites can be upgraded or migrated to WooCommerce, allowing improved functionality and better ecommerce performance.",
  },
];

export default function WooCommerceDevelopmentPage() {
  return (
    <ServiceAppDetailPage
      heroTitlePrefix="WooCommerce "
      heroTitleColored="Development Services"
      heroTitleSuffix=""
      heroDesc1="Build a powerful ecommerce website that drives sales and enhances customer experience."
      heroDesc2="At Gupta Tech Web, we specialize in ecommerce website development in India using WooCommerce to create secure, user-friendly, and conversion-focused online stores designed for long-term business growth."
      heroImage="/assets/images/service/web/ecommerce-scalable-dark.jpg"
      aboutTitlePrefix="WooCommerce for "
      aboutTitleColored="Ecommerce Website Development"
      aboutTitleSuffix=""
      aboutDesc1="WooCommerce is a widely trusted platform for ecommerce website development, built on WordPress and designed to offer flexibility, control, and ease of management. It allows businesses to create fully functional online stores with features like product management, secure payment gateways, and customizable design options."
      aboutDesc2="Whether you are launching a new ecommerce website or upgrading an existing one, WooCommerce provides the right framework to support smooth operations and customer engagement while adapting seamlessly to changing business needs."
      aboutImage1="/assets/images/service/web/ecommerce-about-light.jpg"
      aboutImage2="/assets/images/service/web/web-features-light.jpg"
      featuresTitle="Benefits of Using WooCommerce"
      features={features}
      steps={steps}
      servicesTitlePrefix="Our "
      servicesTitleColored="WooCommerce Development"
      servicesTitleSuffix="Services"
      servicesDesc="We provide complete WooCommerce development services to help businesses create, manage, and grow high-performing ecommerce websites."
      servicesList={servicesList}
      scalableTitleLine1="Conversion-Focused"
      scalableTitleLine2="WooCommerce Online"
      scalableTitleLine3="Stores & Custom Plugins"
      scalableImage="/assets/images/service/web/web-scalable-dark.jpg"
      whyChooseTitlePrefix="Why Choose "
      whyChooseTitleColored="Gupta Tech Web"
      whyChooseTitleSuffix="for WooCommerce"
      whyChooseDesc="We combine WordPress engineering depth with practical ecommerce strategy to build stores that convert visitors into loyal buyers."
      whyItems={whyItems}
      whyRightTitle="Tailored WooCommerce Growth"
      whyRightDesc1="Our WooCommerce stores empower your team to manage catalogs, coupons, orders, and analytics effortlessly."
      whyRightDesc2="We pair reliable payment integrations with ongoing speed tuning and security protection for uninterrupted online sales."
      techStackTitlePrefix="Technologies "
      techStackTitleColored="In Our WooCommerce"
      techStackTitleSuffix="Stack"
      techLogos={[
        "woocommerce",
        "wordpress",
        "php",
        "mysql",
        "stripe",
        "html5",
        "css3",
        "javascript",
        "tailwind",
        "ga4",
        "search-console",
        "cloudflare",
      ]}
      faqSubtitle="WooCommerce Development FAQs"
      faqDesc="Get answers to common questions about ecommerce website development and WooCommerce services."
      faqs={faqs}
      bannerTitle="Build Your High-Converting Ecommerce Website Today"
      bannerCtaText="Get Our Quote →"
      bannerCtaHref="/contact"
    />
  );
}
