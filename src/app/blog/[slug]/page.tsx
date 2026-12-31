import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionBody from "@/components/SectionBody";
import { blogPosts, formatDate, readingTime } from "@/lib/blog";
import { breadcrumbs, jsonLd } from "@/lib/content";
import { pageMeta, siteConfig } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  return post ? pageMeta(post.title, post.excerpt, `/blog/${post.slug}`) : {};
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const company = { "@type": "Organization", name: siteConfig.name, url: siteConfig.url, logo: { "@type": "ImageObject", url: `${siteConfig.url}/icon.png` } };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
    image: [`${siteConfig.url}${post.image?.src ?? "/og-image.png"}`],
    author: company,
    publisher: company,
    mainEntityOfPage: `${siteConfig.url}${path}`,
  };
  const trail = breadcrumbs(siteConfig.url, [{ name: "Home", path: "" }, { name: "Blog", path: "/blog" }, { name: post.title, path }]);

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([articleSchema, trail])} />

      <header className="border-b border-line bg-paper">
        <div className="wrap py-14 sm:py-16">
          <Link href="/blog" className="link">All articles</Link>
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-muted">
            {siteConfig.name}. {post.updatedAt ? `Updated ${formatDate(post.updatedAt)}` : formatDate(post.date)}. {readingTime(post)}.
          </p>
        </div>
      </header>

      <div className="wrap py-12 lg:py-16">
        {post.image && (
          <div className="relative mb-12 aspect-video max-w-4xl overflow-hidden rounded-xl border border-line">
            <Image src={post.image.src} alt={post.image.alt} fill preload sizes="(max-width: 1024px) 100vw, 896px" className="object-cover" />
          </div>
        )}
        <div className="max-w-2xl text-lg">
          <p className="leading-relaxed">{post.intro}</p>
          {post.sections.map((section) => (
            <section key={section.title} className="mt-11">
              <h2 className="mb-4 text-2xl font-semibold tracking-tight sm:text-3xl">{section.title}</h2>
              <SectionBody section={section} />
            </section>
          ))}
        </div>
        <div className="mt-14 flex max-w-2xl flex-wrap gap-3 border-t border-line pt-8">
          {post.related.map(({ label, href }) => <Link key={href} href={href} className="btn-secondary">{label}</Link>)}
        </div>
      </div>
    </article>
  );
}
