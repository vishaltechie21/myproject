import type { Metadata } from "next";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  updatedAt?: string;
  author: string;
  category: string;
  image?: string;
  readTime: string;
  relatedServices: string[];
};

export const siteConfig = {
  name: "Vishray Technologies",
  product: "Vishray ERP",
  url: "https://vishray.me",
  description:
    "Vishray ERP is business software with five modules: Hospital, HRMS & Payroll, Factory, Real Estate CRM and Accounts. Vishray Technologies also builds websites and mobile apps.",
  contact: {
    email: "vishraytechnology@gmail.com",
    phone: "+91 97609 10521",
    address: "145 P Pocket, Pallavpuram Phase 2, Modipuram, Meerut, Uttar Pradesh, India",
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
export const overviewVideo = { src: "/videos/overview.mp4", poster: "/videos/overview.webp", seconds: 34 };

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "crm-logic-for-real-estate-teams",
    title: "How real estate teams can follow up on leads faster",
    excerpt:
      "A lead that waits goes cold. Here is what to record, and why it helps the next person reply quickly.",
    content:
      "Real estate teams move quickly, and lead follow-up has to move faster.\n\nThe core of the system is not just capturing a lead, but routing it to the right person, at the right time, with the right context.\n\nWhen your CRM stores source, project, budget, and status in a consistent way, your team can respond faster and measure outcomes more clearly.",
    date: "2026-03-01",
    updatedAt: "2026-03-22",
    author: "Vishray team",
    category: "CRM",
    image: "/screens/crm-leads.webp",
    readTime: "4 min read",
    relatedServices: ["/products/crm", "/contact"],
  },
  {
    id: "2",
    slug: "website-speed-that-converts",
    title: "A faster website brings more enquiries",
    excerpt:
      "Speed affects how much visitors trust you, and how many of them contact you.",
    content:
      "A slow website quietly costs leads.\n\nIf the first interaction feels delayed or unstable, buyers and clients assume the rest of the experience will be the same.\n\nSpeed, layout stability, and simple navigation all improve the chance that a visitor becomes a qualified inquiry.",
    date: "2026-02-14",
    updatedAt: "2026-03-10",
    author: "Vishray team",
    category: "Web Performance",
    readTime: "3 min read",
    relatedServices: ["/services/web", "/contact"],
  },
  {
    id: "3",
    slug: "automation-for-finance-operations",
    title: "Repeated work a finance team can hand to software",
    excerpt:
      "Reminders, document collection and status updates are good places to start.",
    content:
      "Automation works best when it supports the workflow instead of replacing it.\n\nFor finance teams, that usually means repetitive intake tasks, status updates, reminders, and document tracking.\n\nThe result is a cleaner operation with fewer missed steps and better visibility for the team.",
    date: "2026-01-20",
    updatedAt: "2026-02-05",
    author: "Vishray team",
    category: "Automation",
    image: "/screens/accounts-payroll.webp",
    readTime: "5 min read",
    relatedServices: ["/products/accounts", "/services"],
  },
];