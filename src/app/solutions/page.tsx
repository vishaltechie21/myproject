import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import Screen from "@/components/Screen";
import { productHref, products } from "@/lib/products";
import { pageMeta } from "@/lib/site";
import { solutionHref, solutions } from "@/lib/solutions";

export const metadata = pageMeta("ERP for Hospitals, Factories and Builders", "Which Vishray ERP modules suit hospitals, offices, factories and builders, with pages for footwear, garments, furniture, loan agencies and insurance.", "/solutions");

const businesses = [
  { title: "Hospitals and clinics", text: "One patient record from the front desk to the final bill: appointments, OPD queue, beds, lab, pharmacy and dues.", modules: ["hospital", "accounts", "hrms"], screen: "hospital-dashboard" },
  { title: "Offices with a growing team", text: "Attendance, leave, salary, payslips and company assets, with a login for every employee. Add Accounts for vouchers, invoices and the final reports.", modules: ["hrms", "accounts"], screen: "hrms-attendance" },
  { title: "Factories", text: "For footwear, garments, furniture and electronics. Know your material stock, see each work order stage by stage, bill with GST at dispatch, and pay wages from the work done.", modules: ["factory", "hrms"], screen: "factory-dashboard" },
  { title: "Builders and property dealers", text: "Collect leads from ads and portals, follow up by call and WhatsApp, and see which unit is free in every tower. Post bookings and brokerage to Accounts, with the RERA 70/30 escrow shown separately.", modules: ["crm", "accounts", "hrms"], screen: "crm-units" },
  { title: "Loan agencies and insurance companies", text: "Keep every enquiry in one list, share leads between agents, and follow up by call, WhatsApp and dated tasks. The manager sees who has not been called yet.", modules: ["crm", "hrms", "accounts"], screen: "crm-leads" },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHeader title="What kind of business do you run?" lead="Find yours below to see which modules fit." />
      <div className="wrap divide-y divide-line">
        {businesses.map((business) => (
          <section key={business.title} className="grid gap-8 py-14 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-14">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">{business.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{business.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {products.filter((product) => business.modules.includes(product.slug)).map((product) => (
                  <li key={product.slug}>
                    <Link href={productHref(product)} className="flex items-center gap-2 rounded-lg border border-line px-3.5 py-2 font-medium hover:border-brand hover:text-brand">
                      <product.icon className="h-4 w-4 text-brand" aria-hidden /> {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Screen src={`/screens/${business.screen}.webp`} alt={`Screen used by ${business.title.toLowerCase()}`} />
          </section>
        ))}
      </div>
      <section className="border-t border-line bg-paper">
        <div className="wrap py-14 lg:py-16">
          <h2 className="h-section">Read about your kind of work</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution) => (
              <li key={solution.slug}>
                <Link href={solutionHref(solution)} className="block h-full rounded-lg border border-line bg-white p-5 transition-colors hover:border-brand">
                  <span className="font-medium">{solution.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{solution.seo.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
