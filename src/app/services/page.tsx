import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import DemoButton from "@/components/DemoButton";
import PageHeader from "@/components/PageHeader";
import { serviceHref, services } from "@/lib/services";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Website and App Development in Meerut", "Website design and hosting, Android and iPhone apps, UI/UX design and custom CRM development from Vishray Technologies, Meerut.", "/services");

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Websites, apps and custom software" lead="Besides Vishray ERP, we design and build for businesses that need something of their own.">
        <DemoButton interest="Website or mobile app">Tell us what you need</DemoButton>
      </PageHeader>
      <section className="wrap divide-y divide-line py-10 lg:py-14">
        {services.map((service) => (
          <article key={service.slug} className="grid gap-4 py-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
            <h2 className="flex items-center gap-3 self-start text-2xl font-semibold tracking-tight">
              <service.icon className="h-6 w-6 text-brand" aria-hidden /> {service.name}
            </h2>
            <div>
              <p className="text-xl font-medium leading-snug">{service.tagline}</p>
              <p className="mt-2 leading-relaxed text-muted">{service.description}</p>
              <Link href={serviceHref(service)} className="link mt-4">
                What is included<span className="sr-only"> in {service.name}</span> <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </article>
        ))}
      </section>
      <CtaBand title="Tell us what you want to build" text="Send a message with a few lines about your idea. We will reply with questions and a quote." interest="Website or mobile app" />
    </>
  );
}
