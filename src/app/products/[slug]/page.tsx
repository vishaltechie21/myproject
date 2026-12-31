import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import DemoButton from "@/components/DemoButton";
import ProductVideo from "@/components/ProductVideo";
import Screen from "@/components/Screen";
import SectionBody from "@/components/SectionBody";
import { breadcrumbs, jsonLd } from "@/lib/content";
import { extraUserPrice, productHref, products, rupees } from "@/lib/products";
import { pageMeta, siteConfig } from "@/lib/site";
import { solutionHref, solutionsFor } from "@/lib/solutions";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return {};
  return pageMeta(product.seo.title, product.seo.description, productHref(product));
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const [cover, ...otherShots] = product.shots;
  const pages = solutionsFor(product.slug);
  const breadcrumbSchema = breadcrumbs(siteConfig.url, [
    { name: "Home", path: "" },
    { name: "Modules", path: "/products" },
    { name: product.name, path: productHref(product) },
  ]);

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `Vishray ERP: ${product.name}`,
    description: product.seo.description,
    url: `${siteConfig.url}${productHref(product)}`,
    image: `${siteConfig.url}${cover.src}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web browser",
    publisher: { "@id": `${siteConfig.url}/#organization` },
    offers: {
      "@type": "Offer",
      price: product.price.perMonth,
      priceCurrency: "INR",
      url: `${siteConfig.url}/pricing`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: product.price.perMonth,
        priceCurrency: "INR",
        unitCode: "MON",
        valueAddedTaxIncluded: false,
      },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd([breadcrumbSchema, softwareSchema])} />

      <section className="border-b border-line bg-paper">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl">{product.seo.heading}</h1>
            <p className="mt-4 text-xl font-medium leading-snug">{product.tagline}</p>
            <p className="mt-4 leading-relaxed text-muted">{product.description}</p>
            <p className="mt-5">
              <span className="font-medium">{rupees(product.price.perMonth)} per month</span>{" "}
              <span className="text-muted">for {product.price.includes}, then {rupees(extraUserPrice)} for each extra {product.slug === "hrms" ? "employee" : "user"}. GST extra.</span>
              {product.slug === "crm" && <> <Link href="#plans" className="link">Unit inventory and some other features need the Professional plan</Link></>}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <DemoButton interest={product.name} />
              <Link href="/pricing" className="btn-secondary">Pricing</Link>
            </div>
          </div>
          <ProductVideo video={product.video} title={`${product.name} in ${product.video.seconds} seconds`} eager />
        </div>
      </section>

      <section className="wrap py-16 lg:py-20">
        <h2 className="h-section">What you will see</h2>
        <p className="mt-3 text-muted">Real screens of the software, filled with sample data.</p>
        <figure className="mt-10">
          <Screen src={cover.src} alt={`${product.name} screen: ${cover.title}`} sizes="(max-width: 640px) 134vw, (max-width: 1152px) 100vw, 1088px" />
          <figcaption className="mt-5 max-w-3xl">
            <span className="text-xl font-semibold tracking-tight">{cover.title}</span>
            <span className="mt-1.5 block leading-relaxed text-muted">{cover.text}</span>
          </figcaption>
        </figure>
        <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {otherShots.map((shot, index) => (
            <figure key={shot.src} className={otherShots.length % 2 && index === 0 ? "md:col-span-2" : ""}>
              <Screen src={shot.src} alt={`${product.name} screen: ${shot.title}`} sizes="(max-width: 640px) 134vw, (max-width: 768px) 100vw, 540px" />
              <figcaption className="mt-4">
                <span className="text-lg font-semibold tracking-tight">{shot.title}</span>
                <span className="mt-1 block leading-relaxed text-muted">{shot.text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="wrap py-16 lg:py-20">
          <h2 className="h-section">Everything in the menu</h2>
          <p className="mt-3 text-muted">These are the menus your team will find in the software.</p>
          <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {product.menus.map((menu) => (
              <div key={menu.title} className="border-t border-line pt-5">
                <h3 className="text-lg font-semibold tracking-tight">{menu.title}</h3>
                <ul className="mt-3 space-y-2 text-muted">
                  {menu.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-12 rounded-lg bg-brand-soft px-5 py-4 font-medium text-brand-dark">{product.worksWith}</p>
        </div>
      </section>

      <div className="wrap divide-y divide-line border-b border-line">
        {product.topics.map((topic) => (
          <section key={topic.title} id={topic.id} className="grid gap-6 py-14 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
            <h2 className="text-balance text-3xl font-semibold tracking-tight">{topic.title}</h2>
            <SectionBody section={topic} />
          </section>
        ))}
        {pages.length > 0 && (
          <section className="grid gap-6 py-14 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
            <h2 className="text-balance text-3xl font-semibold tracking-tight">Read more</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {pages.map((page) => (
                <li key={page.slug}>
                  <Link href={solutionHref(page)} className="block h-full rounded-lg border border-line p-5 transition-colors hover:border-brand">
                    <span className="font-medium">{page.seo.heading}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <section className="wrap py-14">
        <h2 className="text-2xl font-semibold tracking-tight">Other modules</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {products.filter((item) => item.slug !== product.slug).map((item) => (
            <Link key={item.slug} href={productHref(item)} className="rounded-lg border border-line p-5 transition-colors hover:border-brand">
              <item.icon className="h-5 w-5 text-brand" aria-hidden />
              <span className="mt-3 block font-medium">{item.name}</span>
              <span className="mt-1 block text-sm text-muted">{item.audience}</span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title={`See ${product.name} on a call`} text="We will open the software and show you the parts that match your work." interest={product.name} />
    </>
  );
}
