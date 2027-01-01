import Link from "next/link";
import DemoButton from "@/components/DemoButton";
import Faq, { type FaqItem } from "@/components/Faq";
import PageHeader from "@/components/PageHeader";
import { enquiryApp, enquiryUrl } from "@/lib/contact";
import { pageMeta, siteConfig } from "@/lib/site";

export const metadata = pageMeta("Help and Common Questions", "Answers to common questions about Vishray ERP, and how to reach our team.", "/help-center");

const faqs: FaqItem[] = [
  { question: "Where do my staff learn the software?", answer: "HRMS, Hospital and Factory have video lessons inside the software, made on the real screens. For the other modules, ask us to show your team." },
  { question: "Is the CRM only for real estate?", answer: "No. It also suits loan agencies, insurance companies and other sales teams. Unit inventory and property portals are the parts made for real estate." },
  { question: "Can I import my existing leads?", answer: "Yes. Leads can be imported in bulk from an Excel or CSV file." },
  { question: "Can I make calls from the CRM?", answer: "Yes. The CRM connects to calling platforms for click-to-call, IVR and call recording. You need an account with the calling company." },
  { question: "Where do leads come from?", answer: "From Meta Ads, Google Ads, Housing.com, 99acres and the form on your website. You can also add them by hand." },
  { question: "What if the internet stops in my factory?", answer: "Work entries in the Factory module can be made without internet. They are sent when the connection is back." },
  { question: "Can employees see their own payslips?", answer: "Yes. Each employee has a login for payslips, attendance, leave and requests." },
  { question: "Do you host websites too?", answer: <>Yes. When we build your website we can also put it online for you. <Link href="/services/web" className="link">About websites</Link></> },
];

export default function HelpPage() {
  return (
    <>
      <PageHeader title="Help" lead="Answers to the questions we hear most.">
        <a href={enquiryUrl("Hi Vishray, I need help with: ", "Help")} target="_blank" rel="noopener noreferrer" className="btn-primary">Ask on {enquiryApp}</a>
        <DemoButton className="btn-secondary" />
      </PageHeader>
      <section className="wrap grid gap-12 py-14 lg:grid-cols-[2fr_1fr] lg:gap-16 lg:py-20">
        <Faq items={faqs} />
        <aside className="h-fit rounded-xl bg-paper p-6">
          <h2 className="text-xl font-semibold tracking-tight">Still need help?</h2>
          <p className="mt-2 leading-relaxed text-muted">Tell us your company name and what is not working. A screenshot helps.</p>
          <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="link mt-5 !flex">{siteConfig.contact.phone}</a>
          <a href={`mailto:${siteConfig.contact.email}`} className="link mt-2 !flex break-all">{siteConfig.contact.email}</a>
        </aside>
      </section>
    </>
  );
}
