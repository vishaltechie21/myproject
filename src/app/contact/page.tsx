import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import PageHeader from "@/components/PageHeader";
import { enquiryApp, enquiryUrl } from "@/lib/contact";
import { pageMeta, siteConfig } from "@/lib/site";

export const metadata = pageMeta("Contact Vishray Technologies, Meerut", "Call or WhatsApp +91 97609 10521, email us, or book a free demo of Vishray ERP. Our office is in Pallavpuram Phase 2, Modipuram, Meerut.", "/contact");

export default function ContactPage() {
  const { phone, email, address } = siteConfig.contact;
  const ways = [
    { icon: Phone, label: "Call", value: phone, href: `tel:${phone.replace(/\s/g, "")}` },
    { icon: MessageCircle, label: enquiryApp, value: "Send us a message", href: enquiryUrl("Hi Vishray, I have a question.") },
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
  ];
  return (
    <>
      <PageHeader title="Talk to us" lead="Ask a question, or leave your details and we will arrange a free demo." />
      <section className="wrap grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:py-20">
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {ways.map((way) => (
              <li key={way.label}>
                <a href={way.href} className="group flex items-start gap-4 py-6">
                  <way.icon className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
                  <span className="min-w-0"><span className="block text-muted">{way.label}</span><span className="block break-all text-xl font-medium group-hover:text-brand">{way.value}</span></span>
                </a>
              </li>
            ))}
            <li className="flex items-start gap-4 py-6">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden />
              <span><span className="block text-muted">Office</span><span className="block text-xl font-medium">{address}</span></span>
            </li>
          </ul>
        </div>
        <div className="h-fit rounded-xl border border-line bg-paper p-6 sm:p-8">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">Book a free demo</h2>
          <LeadForm />
        </div>
      </section>
    </>
  );
}
