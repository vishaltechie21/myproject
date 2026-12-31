import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { productHref, products } from "@/lib/products";
import { siteConfig } from "@/lib/site";

const title = "CRM, HRMS, Hospital & Accounts Software | Vishray Technologies";
const description =
  "Four connected business modules from Vishray Technologies: Real Estate CRM, HRMS & Payroll, Hospital Management and Accounts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteConfig.url}/products` },
  openGraph: { title, description, url: `${siteConfig.url}/products` },
};

export default function ProductsPage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="border-b border-slate-100 bg-slate-50/70 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-success">Products</p>
          <h1 className="mt-4 text-4xl font-black uppercase italic tracking-tighter text-slate-950 md:text-7xl">
            Four modules.
            <span className="block text-success">One system.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-slate-600 md:text-lg">
            Start with the module you need today and add the others later. CRM, HRMS and Hospital all connect to Accounts.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-2 lg:py-24">
        {products.map((product) => (
          <Link
            key={product.slug}
            href={productHref(product)}
            className="group flex flex-col rounded-[2.5rem] border border-slate-100 bg-slate-50 p-8 transition-all hover:-translate-y-1 hover:border-success/20 hover:bg-white hover:shadow-2xl lg:p-10"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10 text-success transition-all group-hover:bg-success group-hover:text-white">
              <product.icon className="h-7 w-7" />
            </div>
            <h2 className="text-2xl font-black uppercase italic tracking-tighter text-slate-950 md:text-3xl">{product.name}</h2>
            <p className="mt-2 text-sm font-bold text-success">{product.audience}</p>
            <p className="mt-4 font-medium leading-relaxed text-slate-600">{product.description}</p>
            <ul className="mb-8 mt-6 grid gap-3 sm:grid-cols-2">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm font-medium text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                  {item}
                </li>
              ))}
            </ul>
            <span className="mt-auto inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-success">
              See all features <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
