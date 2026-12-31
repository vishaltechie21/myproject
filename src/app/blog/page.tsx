import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { blogPosts, formatDate, readingTime } from "@/lib/blog";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Blog on CRM, Websites and Accounts", "Practical articles on real estate lead follow-up, faster websites and finance work from the team that builds Vishray ERP.", "/blog");

export default function BlogIndexPage() {
  return (
    <>
      <PageHeader title="Blog" lead="Practical articles on sales follow-up, websites and accounts work." />
      <section className="wrap divide-y divide-line py-8 lg:py-12">
        {blogPosts.map((post) => (
          <article key={post.slug} className="grid gap-3 py-9 md:grid-cols-[12rem_1fr] md:gap-10">
            <p className="text-muted">
              {formatDate(post.updatedAt ?? post.date)}
              <span className="block">{readingTime(post)}</span>
            </p>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                <Link href={`/blog/${post.slug}`} className="hover:text-brand">{post.title}</Link>
              </h2>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
