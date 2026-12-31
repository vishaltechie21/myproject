import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Real Estate CRM Development",
  description: "CRM development for builders, developers and channel partners, with lead pipeline management, call logging and calling platform integrations.",
  alternates: {
    canonical: "https://vishray.me/services/crm",
  },
  openGraph: {
    title: "Real Estate CRM Development | Vishray Technologies",
    description: "CRM development for builders, developers and channel partners, with lead pipeline management, call logging and calling platform integrations.",
    url: "https://vishray.me/services/crm",
  },
};

export default function CrmServiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://vishray.me"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://vishray.me/services"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "CRM Development",
        "item": "https://vishray.me/services/crm"
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "CRM Development",
    "name": "Enterprise CRM Development",
    "provider": {
      "@type": "Organization",
      "name": "Vishray Technologies",
      "logo": "https://vishray.me/icon.png"
    },
    "description": "Tailor-made CRM software solutions designed specifically for real estate builders and channel partners to automate lead capture, pipeline tracking, and calling systems.",
    "areaServed": "Worldwide"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {children}
    </>
  );
}
