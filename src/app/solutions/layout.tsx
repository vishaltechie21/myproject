import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tailored Software Solutions",
  description: "Business software for real estate firms, hospitals and clinics, HR teams and accounts departments: CRM, HRMS, Hospital Management and Accounts.",
  alternates: {
    canonical: "https://vishray.me/solutions",
  },
  openGraph: {
    title: "Tailored Software Solutions | Vishray Technologies",
    description: "Business software for real estate firms, hospitals and clinics, HR teams and accounts departments: CRM, HRMS, Hospital Management and Accounts.",
    url: "https://vishray.me/solutions",
  },
};

export default function SolutionsLayout({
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
        "name": "Solutions",
        "item": "https://vishray.me/solutions"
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
