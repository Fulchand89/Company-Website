export const metadata = {
  title: {
    default: "UI/UX Design Services",
    template: "%s | Gupta Tech Web",
  },
  description: "Gupta Tech Web creates intuitive, human-centric UI/UX designs, interactive Figma prototypes, and scalable design systems for web and mobile applications.",
  alternates: {
    canonical: "https://guptatechweb.com/service/ui-ux",
  },
  openGraph: {
    title: "UI/UX Design Services | Gupta Tech Web",
    description: "Gupta Tech Web creates intuitive, human-centric UI/UX designs, interactive Figma prototypes, and scalable design systems for web and mobile applications.",
    url: "https://guptatechweb.com/service/ui-ux",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UI/UX Design Services | Gupta Tech Web",
    description: "Gupta Tech Web creates intuitive, human-centric UI/UX designs, interactive Figma prototypes, and scalable design systems for web and mobile applications.",
  },
};

export default function ServiceUiUxLayout({ children }) {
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
        "name": "UI/UX Design",
        "item": "https://guptatechweb.com/service/ui-ux"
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
