import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import DemoButton from "@/components/DemoButton";
import Faq, { type FaqItem } from "@/components/Faq";
import LeadForm from "@/components/LeadForm";
import ModuleTour from "@/components/ModuleTour";
import ProductVideo from "@/components/ProductVideo";
import Screen from "@/components/Screen";
import { extraUserPrice, productHref, products, rupees } from "@/lib/products";
import { overviewVideo, pageMeta, siteConfig } from "@/lib/site";

const title = "ERP Software for Hospitals, Factories & Builders | Vishray";
const description = "ERP software for Indian businesses: Hospital, HRMS & Payroll, Factory, CRM and Accounts. Take one module or all five. From ₹1,199 per month.";
export const metadata = { ...pageMeta(title, description, ""), title: { absolute: title } };

const postings = [
  { from: "Hospital", text: "The day's collection, insurance claims and doctor payouts", href: "/products/hospital" },
  { from: "HRMS", text: "The monthly salary run, PF, ESI and staff advances", href: "/products/hrms" },
  { from: "CRM", text: "A booking, a brokerage bill or a refund", href: "/products/crm" },
];

const steps = [
  { title: "See a demo", text: "We show you the module on a call, using the kind of work you do." },
  { title: "Choose your modules", text: "Take one or several. Others can be added when you need them." },
  { title: "Set up your team", text: "Add your staff, give each person a login, and decide what each one can see." },
];

const faqs: FaqItem[] = [
  { question: "Can I take only one module?", answer: "Yes. Each module works on its own. If you add Accounts later, it can take entries from Hospital, HRMS and CRM." },
  { question: "Do I have to install anything?", answer: "No. Vishray ERP opens in a web browser, on a computer or a phone." },
  { question: "Can I control what each person sees?", answer: "Yes. Every staff member has a login, and you choose which screens and actions that person gets." },
  { question: "Is the CRM only for real estate?", answer: <>No. Loan agencies, insurance companies and other teams that call their leads can use it too. The unit inventory is for builders. See the pages for <Link href="/solutions/loan-agency-crm" className="link">loan agencies</Link> and <Link href="/solutions/insurance-crm" className="link">insurance</Link>.</> },
  { question: "Can I bring in the lists I already have?", answer: "Leads can be imported into the CRM, and factory materials can be imported from Excel. Ask us about other lists on the demo call." },
  { question: "What does it cost?", answer: <>Every module has a monthly price. {products.map((product) => `${product.shortName} is ${rupees(product.price.perMonth)}`).join(", ")}. Each extra user is {rupees(extraUserPrice)} per month. GST is extra. <Link href="/pricing" className="link">See pricing</Link></> },
];

export default function Home() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/icon.png`,
      description: siteConfig.description,
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phone,
      address: { "@type": "PostalAddress", ...siteConfig.contact.postal },
      sameAs: ["https://github.com/vishaltechie21", "https://linkedin.com/in/vishal-thakur-vt"],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Vishray ERP modules",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: product.name,
        url: `${siteConfig.url}${productHref(product)}`,
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section className="border-b border-line bg-paper">
        <div className="wrap pb-16 pt-14 sm:pt-20 lg:pb-20">
          <h1 className="h-page max-w-4xl">ERP software to run your whole business on one system</h1>
          <p className="lead mt-5 max-w-2xl">
            Vishray ERP has a module for each part of the work: hospital, staff, factory, sales and accounts. Start with one and add the rest when you need them.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <DemoButton />
            <a href="#video" className="btn-secondary">Watch the 34-second video</a>
          </div>
          <div className="mt-12 lg:mt-14">
            <ModuleTour />
          </div>
        </div>
      </section>

      <section id="video" className="bg-night text-white">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-[1fr_1.7fr] lg:items-center lg:py-20">
          <div>
            <h2 className="text-balance text-3xl font-semibold leading-tight tracking-[-0.025em] sm:text-4xl">See all five modules in 34 seconds</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">Recorded on the real screens with sample data. The voice is in Hindi and the captions are in English.</p>
            <Link href="/demo" className="mt-6 inline-flex items-center gap-2 font-medium text-white underline underline-offset-4 hover:text-teal-200">
              A video for each module <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ProductVideo video={overviewVideo} title="Vishray ERP overview" />
        </div>
      </section>

      <section className="wrap py-16 lg:py-24">
        <h2 className="h-section max-w-2xl">Five modules, each made for one kind of work</h2>
        <div className="mt-10 divide-y divide-line border-t border-line lg:mt-14">
          {products.map((product) => (
            <article key={product.slug} className="grid gap-8 py-12 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-14">
              <div>
                <h3 className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
                  <product.icon className="h-6 w-6 text-brand" aria-hidden /> {product.name}
                </h3>
                <p className="mt-1.5 text-muted">{product.audience}</p>
                <ul className="mt-5 space-y-2.5">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden /> {item}
                    </li>
                  ))}
                </ul>
                <Link href={productHref(product)} className="link mt-6">
                  See {product.name} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
              <Link href={productHref(product)} tabIndex={-1} aria-hidden>
                <Screen src={product.shots[1].src} alt="" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <h2 className="h-section">Enter it once. Accounts gets it too.</h2>
            <p className="lead mt-4">Work done in three modules can be posted to Accounts, so your accountant does not type the same figures again.</p>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {postings.map((item) => (
                <div key={item.from} className="grid grid-cols-[6rem_1fr] gap-4 py-4">
                  <dt className="font-medium"><Link href={item.href} className="text-brand hover:underline">{item.from}</Link></dt>
                  <dd className="text-muted">{item.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-muted">Factory makes its own GST bills and can export its entries for Tally.</p>
          </div>
          <Screen src="/screens/accounts-payroll.webp" alt="Accounts screen: salary runs from HRMS waiting to be posted" />
        </div>
      </section>

      <section className="wrap py-16 lg:py-20">
        <h2 className="h-section">How to start</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-brand pt-5">
              <h3 className="text-xl font-semibold tracking-tight">{index + 1}. {step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="demo-form" className="border-t border-line bg-paper">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <h2 className="h-section">Common questions</h2>
            <div className="mt-8"><Faq items={faqs} /></div>
          </div>
          <div className="h-fit rounded-xl border border-line bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight">फ्री डेमो बुक करें</h2>
            <p className="mb-6 mt-2 text-muted">Leave your name and number. We will call you.</p>
            <LeadForm />
          </div>
        </div>
      </section>

      <CtaBand title="Need a website or an app as well?" text="The same team designs and builds websites and mobile apps. Tell us what you have in mind." interest="Website or mobile app" />
    </>
  );
}
