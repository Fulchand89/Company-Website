export const metadata = {
  title: "Digital Marketing & SEO Services",
  description: "Data-driven SEO, PPC, and social media marketing services from Gupta Tech Web to grow search visibility, qualified leads, and ROI.",
  alternates: {
    canonical: "https://guptatechweb.com/service/digital-marketing",
  },
  openGraph: {
    title: "Digital Marketing & SEO Services | Gupta Tech Web",
    description: "Data-driven SEO, PPC, and social media marketing services from Gupta Tech Web to grow search visibility, qualified leads, and ROI.",
    url: "https://guptatechweb.com/service/digital-marketing",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing & SEO Services | Gupta Tech Web",
    description: "Data-driven SEO, PPC, and social media marketing services from Gupta Tech Web to grow search visibility, qualified leads, and ROI.",
  },
};

export default function ServiceDigitalMarketingLayout({ children }) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://guptatechweb.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://guptatechweb.com/service"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Digital Marketing",
        "item": "https://guptatechweb.com/service/digital-marketing"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
