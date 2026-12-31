import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { blogPosts, pageMeta } from "@/lib/site";

export const metadata = pageMeta("Blog", "Short articles on lead follow-up, websites and office work from the Vishray team.", "/blog");

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function BlogIndexPage() {
  return (
    <>
      <PageHeader title="Blog" lead="Short articles on sales follow-up, websites and office work." />
      <section className="wrap divide-y divide-line py-8 lg:py-12">
        {blogPosts.map((post) => (
          <article key={post.slug} className="grid gap-3 py-9 md:grid-cols-[12rem_1fr] md:gap-10">
            <p className="text-muted">
              {formatDate(post.date)}
              <span className="block">{post.readTime}</span>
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
