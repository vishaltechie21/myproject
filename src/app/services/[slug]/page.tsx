import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import DemoButton from "@/components/DemoButton";
import PageHeader from "@/components/PageHeader";
import { serviceHref, services } from "@/lib/services";
import { pageMeta } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? pageMeta(service.seo.title, service.description, serviceHref(service)) : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHeader title={service.seo.heading} lead={`${service.tagline} ${service.description}`}>
        <DemoButton interest="Website or mobile app">Ask for a quote</DemoButton>
        {service.slug === "crm" && <Link href="/products/crm" className="btn-secondary">See our ready-made CRM</Link>}
      </PageHeader>
      <section className="wrap py-16 lg:py-20">
        <h2 className="h-section">What you get</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {service.included.map((item) => (
            <div key={item.title} className="border-t border-line pt-5">
              <dt className="text-xl font-semibold tracking-tight">{item.title}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="border-t border-line bg-paper">
        <div className="wrap py-16 lg:py-20">
          <h2 className="h-section">How we work</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-brand pt-5">
                <h3 className="text-lg font-semibold">{index + 1}. {step.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="Tell us what you want to build" text="Send a message with a few lines about your idea. We will reply with questions and a quote." interest="Website or mobile app" />
    </>
  );
}
