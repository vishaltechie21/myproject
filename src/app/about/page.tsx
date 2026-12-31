import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import Screen from "@/components/Screen";
import { pageMeta, siteConfig } from "@/lib/site";

export const metadata = pageMeta("About Vishray Technologies, Meerut", "Vishray Technologies is a software company in Meerut. We make Vishray ERP and build websites and mobile apps for businesses across India.", "/about");

const beliefs = [
  { title: "Made for how work is done here", text: "GST bills, PF and ESI, RERA escrow, job work challans, WhatsApp and UPI are part of the screens, because they are part of the day." },
  { title: "One look across all modules", text: "The menu, the lists and the forms work the same way in every module. A person who knows one can find their way in the others." },
  { title: "Plain words", text: "Buttons and menus say what they do, so new staff can start without a long training." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="We make software for everyday business work" lead={`${siteConfig.name} makes ${siteConfig.product}, one system with modules for hospitals, staff, factories, sales and accounts. We also build websites and mobile apps.`} />
      <section className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:py-20">
        <div>
          <h2 className="h-section">Why we built it</h2>
          <p className="mt-5 leading-relaxed text-muted">
            Many businesses keep leads in one app, attendance in a register, stock in Excel and accounts somewhere else. The same name and the same amount are typed again and again.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Vishray ERP puts this work in one place. You can start with a single module, and the others will be there when you need them.
          </p>
          <Link href="/products" className="btn-primary mt-7">See the modules</Link>
        </div>
        <Screen src="/screens/accounts-dashboard.webp" alt="Vishray ERP accounts dashboard" />
      </section>
      <section className="border-t border-line bg-paper">
        <div className="wrap py-16 lg:py-20">
          <h2 className="h-section">How we design it</h2>
          <dl className="mt-10 grid gap-10 md:grid-cols-3">
            {beliefs.map((item) => (
              <div key={item.title} className="border-t border-line pt-5">
                <dt className="text-xl font-semibold tracking-tight">{item.title}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 flex items-center gap-4 text-muted">
            <Image src="/vishray-mark.png" alt="" width={40} height={35} /> {siteConfig.name}, Meerut, Uttar Pradesh
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
