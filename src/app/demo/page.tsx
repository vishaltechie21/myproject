import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import DemoButton from "@/components/DemoButton";
import PageHeader from "@/components/PageHeader";
import ProductVideo from "@/components/ProductVideo";
import { productHref, products } from "@/lib/products";
import { overviewVideo, pageMeta } from "@/lib/site";

export const metadata = pageMeta("ERP Demo Videos in Hindi", "Short Hindi videos of Vishray ERP: Hospital, HRMS, Factory, CRM and Accounts, recorded on the real screens.", "/demo");

export default function DemoPage() {
  return (
    <>
      <PageHeader title="See the software before you call us" lead="Six short videos on the real screens, with sample data. The voice is in Hindi and the captions are in English.">
        <DemoButton>Book a live demo</DemoButton>
      </PageHeader>
      <section className="bg-night text-white">
        <div className="wrap grid gap-8 py-14 lg:grid-cols-[1fr_2fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Start here</h2>
            <p className="mt-3 text-lg leading-relaxed text-slate-300">All five modules, one after the other.</p>
          </div>
          <ProductVideo video={overviewVideo} title="Vishray ERP overview" />
        </div>
      </section>
      <section className="wrap grid gap-x-10 gap-y-14 py-16 md:grid-cols-2 lg:py-20">
        {products.map((product) => (
          <article key={product.slug}>
            <ProductVideo video={product.video} title={product.name} />
            <h2 className="mt-5 text-2xl font-semibold tracking-tight">{product.name}</h2>
            <p className="mt-1.5 leading-relaxed text-muted">{product.tagline}</p>
            <Link href={productHref(product)} className="link mt-3">
              Read about {product.name} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </article>
        ))}
      </section>
      <CtaBand title="Want to try it with your own work?" />
    </>
  );
}
