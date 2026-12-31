/** One part of a longer page: used by the business pages, the module pages and the blog. */
export type ContentSection = {
  /** Only when another page links to this part. */
  id?: string;
  title: string;
  text: string[];
  list?: string[];
  /** Things to do in order, shown with numbers. */
  steps?: string[];
  /** A small table. In a sum, the last row is the result and stands out. */
  example?: { title: string; rows: [label: string, value: string][]; isSum?: boolean; note?: string };
  /** A real screen from public/screens. */
  shot?: { name: string; alt: string; caption?: string };
  link?: { label: string; href: string };
};

/** Structured data for search engines, safe to put inside a script tag. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export const breadcrumbs = (baseUrl: string, trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(({ name, path }, index) => ({ "@type": "ListItem", position: index + 1, name, item: `${baseUrl}${path}` })),
});
