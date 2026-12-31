import { Check } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import DemoButton from "@/components/DemoButton";
import PageHeader from "@/components/PageHeader";
import { products } from "@/lib/products";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Pricing", "Real Estate CRM plans from ₹1,499 a month. HRMS, Hospital, Factory and Accounts by quote.", "/pricing");

const plans = [
  { name: "Starter", price: "₹1,499", text: "For agents and single-project builders.", features: ["Up to 5 users", "Lead management", "Click-to-call", "WhatsApp"], cta: "Start with Starter" },
  { name: "Professional", price: "₹4,999", text: "For sales teams with several projects.", features: ["Unlimited users", "Lead scoring", "Call recording and call reports", "Meta Ads leads", "Unit inventory"], cta: "Start with Professional" },
  { name: "Enterprise", price: "Custom", text: "For large companies with their own needs.", features: ["Multiple projects", "Custom integrations", "Your own branding", "Dedicated relationship manager"], cta: "Ask for a quote" },
];

export default function PricingPage() {
  const quoted = products.filter((product) => product.slug !== "crm");
  return (
    <>
      <PageHeader title="Pricing" lead="The Real Estate CRM has monthly plans. The other modules are priced by quote, because every hospital, factory and office is a different size." />
      <section className="wrap py-16 lg:py-20">
        <h2 className="h-section">Real Estate CRM plans</h2>
        <div className="mt-10 grid overflow-hidden rounded-xl border border-line md:grid-cols-3 md:divide-x md:divide-line">
          {plans.map((plan) => (
            <article key={plan.name} className="flex flex-col border-b border-line p-7 last:border-b-0 md:border-b-0 lg:p-9">
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className="mt-1 text-muted">{plan.text}</p>
              <p className="mt-6 text-4xl font-semibold tracking-tight">
                {plan.price}
                {plan.price !== "Custom" && <span className="text-base font-normal tracking-normal text-muted"> per month</span>}
              </p>
              <ul className="mb-8 mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden /> {feature}</li>
                ))}
              </ul>
              <DemoButton className="btn-secondary mt-auto w-full" interest="Real Estate CRM">{plan.cta}</DemoButton>
            </article>
          ))}
        </div>
      </section>
      <section className="border-t border-line bg-paper">
        <div className="wrap py-16 lg:py-20">
          <h2 className="h-section">Other modules</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">Tell us your number of staff, beds or machines, and we will send a price.</p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {quoted.map((product) => (
              <li key={product.slug} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-start gap-3">
                  <product.icon className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
                  <span><span className="block text-lg font-medium">{product.name}</span><span className="text-muted">{product.audience}</span></span>
                </span>
                <DemoButton className="btn-secondary" interest={product.name}>Ask for a quote</DemoButton>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Not sure what you need?" text="Tell us about your business on a free call. We will suggest the modules that fit." />
    </>
  );
}
