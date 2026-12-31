import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import DemoButton from "@/components/DemoButton";
import Faq from "@/components/Faq";
import Screen from "@/components/Screen";
import SectionBody from "@/components/SectionBody";
import { breadcrumbs, jsonLd } from "@/lib/content";
import { extraUserPrice, productHref, products, rupees } from "@/lib/products";
import { pageMeta, siteConfig } from "@/lib/site";
import { solutionHref, solutions } from "@/lib/solutions";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  return solution ? pageMeta(solution.seo.title, solution.seo.description, solutionHref(solution)) : {};
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) notFound();

  const [main, ...others] = solution.modules.map((moduleSlug) => products.find((product) => product.slug === moduleSlug)!);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbs(siteConfig.url, [
          { name: "Home", path: "" },
          { name: "By type of business", path: "/solutions" },
          { name: solution.name, path: solutionHref(solution) },
        ]))}
      />

      <section className="border-b border-line bg-paper">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl">{solution.seo.heading}</h1>
            <p className="lead mt-5">{solution.lead}</p>
            <p className="mt-5">
              <span className="font-medium">{rupees(main.price.perMonth)} per month</span>{" "}
              <span className="text-muted">for {main.price.includes}, then {rupees(extraUserPrice)} for each extra user. GST extra.</span>
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <DemoButton interest={main.name} />
              <Link href={productHref(main)} className="btn-secondary">See the {main.shortName} module</Link>
            </div>
          </div>
          <figure>
            <Screen src={`/screens/${solution.cover.name}.webp`} alt={solution.cover.alt} eager />
            <figcaption className="mt-3 text-sm text-muted">{solution.cover.caption}</figcaption>
          </figure>
        </div>
      </section>

      <div className="wrap divide-y divide-line">
        {solution.sections.map((section) => (
          <section key={section.title} className={`grid gap-8 py-14 lg:gap-14 lg:py-16 ${section.shot ? "lg:grid-cols-[1fr_1.15fr] lg:items-center" : "lg:grid-cols-[1fr_1.6fr]"}`}>
            {section.shot ? (
              <>
                <div>
                  <h2 className="text-balance text-3xl font-semibold tracking-tight">{section.title}</h2>
                  <div className="mt-4"><SectionBody section={section} /></div>
                </div>
                <figure>
                  <Screen src={`/screens/${section.shot.name}.webp`} alt={section.shot.alt} />
                  {section.shot.caption && <figcaption className="mt-3 text-sm text-muted">{section.shot.caption}</figcaption>}
                </figure>
              </>
            ) : (
              <>
                <h2 className="text-balance text-3xl font-semibold tracking-tight">{section.title}</h2>
                <SectionBody section={section} />
              </>
            )}
          </section>
        ))}
      </div>

      <section className="border-y border-line bg-paper">
        <div className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-14 lg:py-20">
          <h2 className="h-section">Common questions</h2>
          <Faq items={solution.faqs} />
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Modules that go with it</h2>
          <ul className="mt-5 space-y-3">
            {[main, ...others].map((product) => (
              <li key={product.slug}>
                <Link href={productHref(product)} className="link"><product.icon className="h-4 w-4" aria-hidden /> {product.name}</Link>
                <span className="block text-muted">{product.tagline}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">More pages like this</h2>
          <ul className="mt-5 space-y-3">
            {solutions.filter((item) => item.slug !== solution.slug).map((item) => (
              <li key={item.slug}><Link href={solutionHref(item)} className="link">{item.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand interest={main.name} />
    </>
  );
}
