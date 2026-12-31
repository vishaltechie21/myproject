import Link from "next/link";
import { Check } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import DemoButton from "@/components/DemoButton";
import PageHeader from "@/components/PageHeader";
import { productHref, products } from "@/lib/products";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Pricing", "Hospital, HRMS, Factory and Accounts by quote. Real Estate CRM plans from ₹1,499 a month.", "/pricing");

/** Modules priced by quote, and what we need to know to work out the price. */
const quotes = [
  { slug: "hospital", tellUs: "Tell us your number of beds, doctors and staff logins." },
  { slug: "hrms", tellUs: "Tell us your number of employees." },
  { slug: "factory", tellUs: "Tell us what you make and how many people will use it." },
];

const crmPlans = [
  { name: "Starter", price: "₹1,499", text: "For agents and single-project builders.", features: ["Up to 5 users", "Lead management", "Click-to-call", "WhatsApp"], cta: "Start with Starter" },
  { name: "Professional", price: "₹4,999", text: "For sales teams with several projects.", features: ["Unlimited users", "Lead scoring", "Call recording and call reports", "Meta Ads leads", "Unit inventory"], cta: "Start with Professional" },
  { name: "Enterprise", price: "Custom", text: "For large companies with their own needs.", features: ["Multiple projects", "Custom integrations", "Your own branding", "Dedicated relationship manager"], cta: "Ask for a quote" },
];

const cardGrid = "mt-10 grid overflow-hidden rounded-xl border border-line bg-white md:grid-cols-3 md:divide-x md:divide-line";
const card = "flex flex-col border-b border-line p-7 last:border-b-0 md:border-b-0 lg:p-9";

function Features({ items }: { items: string[] }) {
  return (
    <ul className="mb-8 mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden /> {item}
        </li>
      ))}
    </ul>
  );
}

export default function PricingPage() {
  const accounts = products.find((product) => product.slug === "accounts")!;
  return (
    <>
      <PageHeader title="Pricing" lead="Pay only for the modules you use. Hospital, HRMS and Factory are priced to your size. The Real Estate CRM has fixed monthly plans." />

      <section className="wrap py-16 lg:py-20">
        <h2 className="h-section">Hospital, HRMS and Factory</h2>
        <div className={cardGrid}>
          {quotes.map(({ slug, tellUs }) => {
            const product = products.find((item) => item.slug === slug)!;
            return (
              <article key={slug} className={card}>
                <product.icon className="h-6 w-6 text-brand" aria-hidden />
                <h3 className="mt-4 text-xl font-semibold"><Link href={productHref(product)} className="hover:text-brand">{product.name}</Link></h3>
                <p className="mt-1 text-muted">{product.audience}</p>
                <p className="mt-6 text-3xl font-semibold tracking-tight">Price by quote</p>
                <p className="mt-2 text-muted">{tellUs}</p>
                <Features items={product.highlights} />
                <DemoButton className="btn-primary mt-auto w-full" interest={product.name}>Ask for a quote</DemoButton>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="wrap py-16 lg:py-20">
          <h2 className="h-section">Real Estate CRM</h2>
          <div className={cardGrid}>
            {crmPlans.map((plan) => (
              <article key={plan.name} className={card}>
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className="mt-1 text-muted">{plan.text}</p>
                <p className="mt-6 text-4xl font-semibold tracking-tight">
                  {plan.price}
                  {plan.price !== "Custom" && <span className="text-base font-normal tracking-normal text-muted"> per month</span>}
                </p>
                <Features items={plan.features} />
                <DemoButton className="btn-secondary mt-auto w-full" interest="Real Estate CRM">{plan.cta}</DemoButton>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap flex flex-col gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
            <accounts.icon className="h-6 w-6 text-brand" aria-hidden /> {accounts.name}
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted">Take it on its own or with any other module. Priced by quote.</p>
        </div>
        <DemoButton className="btn-secondary" interest={accounts.name}>Ask for a quote</DemoButton>
      </section>

      <CtaBand title="Not sure what you need?" text="Tell us about your business on a free call. We will suggest the modules that fit." />
    </>
  );
}
