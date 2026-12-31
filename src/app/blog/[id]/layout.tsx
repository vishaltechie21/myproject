import { blogPosts, pageMeta } from "@/lib/site";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const decodedId = decodeURIComponent(resolvedParams.id || "");
  const post = blogPosts.find(
    (item) => item.slug === decodedId || item.id === decodedId
  );

  if (!post) {
    return {
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found."
    };
  }

  return pageMeta(post.title, post.excerpt, `/blog/${post.slug}`);
}

export default function BlogPostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
