"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { notFound, useParams } from "next/navigation";
import { useSyncExternalStore } from "react";
import { blogPosts, siteConfig } from "@/lib/site";

type BlogRecord = {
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

const toSlug = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

// The snapshot is the raw string: a new array on every read would re-render forever.
const readStoredBlogs = () => localStorage.getItem("vishray_blogs");

const parseStoredPosts = (raw: string | null): BlogRecord[] => {
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as Array<{
      id: string | number;
      title: string;
      content: string;
      image?: string | null;
      date?: string;
    }>;

    return parsed.map((post, index) => ({
      id: String(post.id || `local-${index}`),
      slug: toSlug(post.title || `blog-${index}`),
      title: post.title || "Untitled post",
      excerpt: (post.content || "").slice(0, 160) + "...",
      content: post.content || "",
      date: post.date || new Date().toISOString().slice(0, 10),
      author: "Vishray team",
      category: "Insights",
      image: post.image || undefined,
      readTime: "3 min read",
      relatedServices: ["/services", "/contact"],
    }));
  } catch {
    return [];
  }
};

const subscribeToBlogStore = (onStoreChange: () => void) => {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener("vishray_blogs_updated", handler as EventListener);

  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("vishray_blogs_updated", handler as EventListener);
  };
};

const linkLabels: Record<string, string> = {
  "/products/crm": "See the Real Estate CRM",
  "/products/accounts": "See the Accounts module",
  "/services/web": "See website services",
  "/services": "See all services",
  "/contact": "Contact us",
};

const formatDate = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
};

export default function BlogDetailPage() {
  const params = useParams<{ id: string }>();
  const routeParam = decodeURIComponent(params.id || "");

  const storedBlogs = useSyncExternalStore(subscribeToBlogStore, readStoredBlogs, () => null);
  const allPosts: BlogRecord[] = [...parseStoredPosts(storedBlogs), ...blogPosts];

  const post = allPosts.find(
    (item) => item.slug === routeParam || item.id === routeParam
  );

  if (!post) {
    notFound();
  }

  const canonical = `${siteConfig.url}/blog/${post.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updatedAt || post.date,
    image: [`${siteConfig.url}${post.image ?? "/og-image.png"}`],
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/icon.png`,
      },
    },
    mainEntityOfPage: canonical,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteConfig.url}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonical,
      },
    ],
  };

  return (
    <article>
      <Script id="article-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
      <Script id="breadcrumb-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />

      <header className="border-b border-line bg-paper">
        <div className="wrap py-14 sm:py-16">
          <Link href="/blog" className="link">All articles</Link>
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-muted">
            {post.author}, {formatDate(post.date)}. {post.readTime}.
          </p>
        </div>
      </header>

      <div className="wrap py-12 lg:py-16">
        {post.image && (
          <div className="relative mb-12 aspect-video max-w-4xl overflow-hidden rounded-xl border border-line">
            <Image src={post.image} alt="" fill sizes="(max-width: 1024px) 100vw, 896px" className="object-cover" />
          </div>
        )}
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          {post.content.split("\n").filter(Boolean).map((paragraph, index) => (
            <p key={`${post.slug}-${index}`}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
          {post.relatedServices.map((href) => (
            <Link key={href} href={href} className="btn-secondary">{linkLabels[href] ?? "Read more"}</Link>
          ))}
        </div>
      </div>
    </article>
  );
}
