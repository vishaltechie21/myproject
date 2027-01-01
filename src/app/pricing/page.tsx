import Link from "next/link";
import { Check } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import DemoButton from "@/components/DemoButton";
import PageHeader from "@/components/PageHeader";
import { crmPlans, extraUserPrice, productHref, products, rupees } from "@/lib/products";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("ERP Software Price in India, per Month", "Hospital ₹3,999, HRMS ₹1,995, Factory ₹6,666, CRM from ₹1,499 and Accounts ₹1,199 per month. Extra users ₹45 each. GST extra.", "/pricing");

const mainModules = products.filter((product) => ["hospital", "hrms", "factory"].includes(product.slug));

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

function Price({ amount }: { amount: string }) {
  return (
    <p className="mt-6 text-4xl font-semibold tracking-tight">
      {amount}
      {amount !== "Custom" && <span className="text-base font-normal tracking-normal text-muted"> per month</span>}
    </p>
  );
}

export default function PricingPage() {
  const accounts = products.find((product) => product.slug === "accounts")!;
  return (
    <>
      <PageHeader title="ERP software pricing" lead={`Pay only for the modules you use. On any module, each extra user is ${rupees(extraUserPrice)} per month. Prices do not include GST.`} />

      <section className="wrap py-16 lg:py-20">
        <h2 className="h-section">Hospital, HRMS and Factory</h2>
        <div className={cardGrid}>
          {mainModules.map((product) => (
            <article key={product.slug} className={card}>
              <product.icon className="h-6 w-6 text-brand" aria-hidden />
              <h3 className="mt-4 text-xl font-semibold"><Link href={productHref(product)} className="hover:text-brand">{product.name}</Link></h3>
              <p className="mt-1 text-muted">{product.audience}</p>
              <Price amount={rupees(product.price.perMonth)} />
              <Features items={[`${product.price.includes} included`, `${rupees(extraUserPrice)} per month for each extra ${product.slug === "hrms" ? "employee" : "user"}`, ...product.highlights]} />
              <DemoButton className="btn-primary mt-auto w-full" interest={product.name} />
            </article>
          ))}
        </div>
      </section>

      <section id="crm" className="border-t border-line bg-paper">
        <div className="wrap py-16 lg:py-20">
          <h2 className="h-section">CRM</h2>
          <p className="lead mt-4 max-w-2xl">For builders, loan agencies, insurance companies and other sales teams.</p>
          <div className={cardGrid}>
            {crmPlans.map((plan) => (
              <article key={plan.name} className={card}>
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className="mt-1 text-muted">{plan.text}</p>
                <Price amount={plan.price} />
                <Features items={plan.features} />
                <DemoButton className="btn-secondary mt-auto w-full" interest="CRM">{plan.cta}</DemoButton>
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
          <p className="mt-2 max-w-2xl leading-relaxed text-muted"><span className="font-medium text-ink">{rupees(accounts.price.perMonth)} per month</span>, with {accounts.price.includes} included. Each extra user is {rupees(extraUserPrice)} per month. Take it on its own or with any other module.
          </p>
        </div>
        <DemoButton className="btn-secondary" interest={accounts.name} />
      </section>

      <CtaBand title="Not sure what you need?" text="Tell us about your business on a free call. We will suggest the modules that fit." />
    </>
  );
}
