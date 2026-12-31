import type { MetadataRoute } from "next";
import { productHref, products } from "@/lib/products";
import { serviceHref, services } from "@/lib/services";
import { blogPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import { solutionHref, solutions } from "@/lib/solutions";

export const revalidate = 3600;

const staticRoutes = [
  "",
  "/about",
  "/blog",
  "/contact",
  "/pricing",
  "/products",
  ...products.map(productHref),
  "/services",
  ...services.map(serviceHref),
  "/solutions",
  ...solutions.map(solutionHref),
  "/help-center",
  "/privacy",
  "/terms",
  "/security",
  "/cookie-policy",
  "/disclaimer",
  "/demo",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const coreUrls: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));

  const blogUrls: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...coreUrls, ...blogUrls];
}