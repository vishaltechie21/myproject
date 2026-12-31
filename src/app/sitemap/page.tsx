import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { productHref, products } from "@/lib/products";
import { serviceHref, services } from "@/lib/services";
import { blogPosts } from "@/lib/blog";
import { pageMeta } from "@/lib/site";
import { solutionHref, solutions } from "@/lib/solutions";

export const metadata = pageMeta("Sitemap", "Every page on the Vishray website.", "/sitemap");

const groups = [
  { title: "Vishray ERP", links: [{ name: "All modules", href: "/products" }, ...products.map((product) => ({ name: product.name, href: productHref(product) })), { name: "Videos", href: "/demo" }, { name: "Pricing", href: "/pricing" }] },
  { title: "By type of business", links: [{ name: "All types", href: "/solutions" }, ...solutions.map((solution) => ({ name: solution.name, href: solutionHref(solution) }))] },
  { title: "Services", links: [{ name: "All services", href: "/services" }, ...services.map((service) => ({ name: service.name, href: serviceHref(service) }))] },
  { title: "Company", links: [{ name: "Home", href: "/" }, { name: "About", href: "/about" }, { name: "Contact", href: "/contact" }, { name: "Help", href: "/help-center" }, { name: "Security", href: "/security" }] },
  { title: "Blog", links: [{ name: "All articles", href: "/blog" }, ...blogPosts.map((post) => ({ name: post.title, href: `/blog/${post.slug}` }))] },
  { title: "Policies", links: [{ name: "Privacy Policy", href: "/privacy" }, { name: "Terms of Service", href: "/terms" }, { name: "Cookie Policy", href: "/cookie-policy" }, { name: "Disclaimer", href: "/disclaimer" }] },
];

export default function SitemapPage() {
  return (
    <>
      <PageHeader title="Sitemap" lead="Every page on this website." />
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <section key={group.title}>
            <h2 className="text-xl font-semibold tracking-tight">{group.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {group.links.map((link) => (
                <li key={link.href}><Link href={link.href} className="text-muted underline-offset-4 hover:text-brand hover:underline">{link.name}</Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
