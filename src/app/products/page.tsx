import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import DemoButton from "@/components/DemoButton";
import PageHeader from "@/components/PageHeader";
import Screen from "@/components/Screen";
import { productHref, products } from "@/lib/products";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("ERP Software Modules", "See all five Vishray ERP modules: Hospital, HRMS & Payroll, Factory, Real Estate CRM and Accounts. Each one works on its own or with the others.", "/products");

export default function ProductsPage() {
  return (
    <>
      <PageHeader title="Five modules. Take the ones you need." lead="Each module works on its own. Hospital, HRMS and CRM can also post their entries to Accounts.">
        <DemoButton />
        <Link href="/demo" className="btn-secondary">Watch the videos</Link>
      </PageHeader>
      <section className="wrap grid gap-x-10 gap-y-16 py-16 md:grid-cols-2 lg:py-20">
        {products.map((product, index) => (
          <article key={product.slug} className={index === 0 ? "md:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-10" : ""}>
            <Screen src={product.shots[0].src} alt={`${product.name} screen: ${product.shots[0].title}`} sizes="(max-width: 640px) 134vw, (max-width: 768px) 100vw, 540px" />
            <div className={index === 0 ? "mt-6 md:mt-0" : "mt-6"}>
              <h2 className="text-2xl font-semibold tracking-tight">{product.name}</h2>
              <p className="mt-1 text-muted">{product.audience}</p>
              <p className="mt-3 leading-relaxed">{product.description}</p>
              <Link href={productHref(product)} className="link mt-4">
                See all features<span className="sr-only"> of {product.name}</span> <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </article>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
