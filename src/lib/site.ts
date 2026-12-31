import type { Metadata } from "next";

export const siteConfig = {
  name: "Vishray Technologies",
  product: "Vishray ERP",
  /** The address Vercel serves. vishray.me redirects here, so canonical links and the sitemap must use www. */
  url: "https://www.vishray.me",
  description:
    "Vishray ERP is business software with five modules: Hospital, HRMS & Payroll, Factory, Real Estate CRM and Accounts. Vishray Technologies also builds websites and mobile apps.",
  contact: {
    email: "vishraytechnology@gmail.com",
    phone: "+91 97609 10521",
    address: "145 P Pocket, Pallavpuram Phase 2, Modipuram, Meerut, Uttar Pradesh, India",
    /** The same address in parts, for search engines. */
    postal: { streetAddress: "145 P Pocket, Pallavpuram Phase 2, Modipuram", addressLocality: "Meerut", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
    /** Country code and number, digits only (e.g. 91 then 10 digits). Leave empty to send enquiries by email. */
    whatsapp: "919760910521",
  },
};

/** Title, description, canonical link and share preview for one page. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = `${siteConfig.url}${path}`;
  const images = [{ url: "/og-image.png", width: 1200, height: 630, alt: `${siteConfig.product} on screen` }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: siteConfig.product, type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** A tour of all the modules together. */
export const overviewVideo = { src: "/videos/overview.mp4", poster: "/videos/overview.webp", seconds: 34, alt: "Hospital dashboard with patients, appointments, revenue and today's queue" };
