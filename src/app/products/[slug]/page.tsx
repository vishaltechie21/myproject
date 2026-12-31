import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Link2 } from "lucide-react";
import { productHref, products } from "@/lib/products";
import { siteConfig } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return {};

  const title = `${product.name} Software | Vishray Technologies`;
  const url = `${siteConfig.url}${productHref(product)}`;
  return {
    title,
    description: product.description,
    alternates: { canonical: url },
    openGraph: { title, description: product.description, url },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Products", item: `${siteConfig.url}/products` },
      { "@type": "ListItem", position: 3, name: product.name, item: `${siteConfig.url}${productHref(product)}` },
    ],
  };

  return (
    <div className="bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />

      <section className="border-b border-slate-100 bg-slate-50/70 py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-success">{product.audience}</p>
            <h1 className="mt-4 text-4xl font-black uppercase italic tracking-tighter text-slate-950 md:text-6xl lg:text-7xl">
              {product.name}
            </h1>
            <p className="mt-6 text-xl font-bold text-slate-900">{product.tagline}</p>
            <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-slate-600 md:text-lg">
              {product.description}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-3 rounded-2xl bg-success px-7 py-4 text-[10px] font-black uppercase tracking-widest text-white transition-transform hover:scale-105">
                Book a demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/pricing" className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-7 py-4 text-[10px] font-black uppercase tracking-widest text-slate-950 transition-colors hover:bg-slate-50">
                View pricing
              </Link>
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-2xl lg:p-10">
            <product.icon className="h-12 w-12 text-success" />
            <ul className="mt-8 space-y-4">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-white/10 pb-4 font-bold">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-success" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-3 text-sm font-medium text-slate-300">
              <Link2 className="mt-0.5 h-4 w-4 shrink-0 text-success" /> {product.worksWith}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
        <h2 className="text-3xl font-black uppercase italic tracking-tighter text-slate-950 md:text-5xl">
          What is <span className="text-success">inside.</span>
        </h2>
        <p className="mt-4 max-w-2xl font-medium text-slate-600">
          The menus below are the ones your team will see in the software.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {product.menus.map((menu) => (
            <div key={menu.title} className="rounded-[2rem] border border-slate-100 bg-slate-50 p-8">
              <h3 className="text-xl font-black uppercase italic tracking-tighter text-slate-950">{menu.title}</h3>
              <ul className="mt-5 space-y-3">
                {menu.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-slate-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-100 bg-slate-50/70 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-black uppercase italic tracking-tighter text-slate-950 md:text-3xl">Other modules</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {products
              .filter((item) => item.slug !== product.slug)
              .map((item) => (
                <Link key={item.slug} href={productHref(item)} className="group rounded-[2rem] border border-slate-100 bg-white p-8 transition-all hover:border-success/30 hover:shadow-xl">
                  <item.icon className="h-7 w-7 text-success" />
                  <h3 className="mt-5 text-lg font-black uppercase italic tracking-tighter text-slate-950">{item.name}</h3>
                  <p className="mt-2 text-sm font-medium text-slate-600">{item.tagline}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
