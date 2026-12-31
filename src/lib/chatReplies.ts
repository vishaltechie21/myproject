import { productHref, products } from "@/lib/products";

export type ChatReply = {
  content: string;
  link?: { label: string; href: string };
};

const contactLink = { label: "Book a demo", href: "/contact" };

const productReply = (slug: string, content: string): ChatReply => {
  const product = products.find((item) => item.slug === slug)!;
  return { content, link: { label: `See ${product.name}`, href: productHref(product) } };
};

/** Checked in order: the first pattern that matches the visitor's message wins. */
const replies: [RegExp, ChatReply][] = [
  [/\b(demo|book|trial|try)\b/, { content: "Happy to show you the software. Send us your name and number and we will arrange a demo.", link: contactLink }],
  [/\b(pric\w*|costs?|plans?|rates?|fees?)\b/, { content: "Our plans are on the pricing page. For HRMS, Hospital or Accounts, contact us for a quote.", link: { label: "See pricing", href: "/pricing" } }],
  [/hospital|clinic|patient|pharmacy|doctor|\blab\b/, productReply("hospital", "Hospital Management covers appointments, admissions, lab, pharmacy and billing on one patient record.")],
  [/hrms|\bhr\b|payroll|attendance|employee|salary|leave/, productReply("hrms", "HRMS covers hiring, attendance, leave, performance, payroll and assets, with a self-service portal for employees.")],
  [/account|invoice|voucher|ledger|balance sheet/, productReply("accounts", "Accounts covers vouchers, invoices and financial reports, and takes entries from CRM, HRMS and Hospital.")],
  [/call|dialer|ivr/, productReply("crm", "The CRM connects to calling platforms for IVR, click-to-call and call recording.")],
  [/\bcrm\b|real estate|property|builder|\bleads?\b|\bdeals?\b/, productReply("crm", "Our Real Estate CRM covers leads, deals, calls, WhatsApp and unit inventory for builders and channel partners.")],
  [/website|hosting|design|mobile app|\bapp\b/, { content: "We also design, build and host websites, and build mobile apps.", link: { label: "See services", href: "/services" } }],
];

const fallback: ChatReply = {
  content: "We have four modules: Real Estate CRM, HRMS & Payroll, Hospital Management and Accounts. Which one would you like to know about? For anything else, our team can help.",
  link: { label: "See all products", href: "/products" },
};

export function getChatReply(message: string): ChatReply {
  const text = message.toLowerCase();
  return replies.find(([pattern]) => pattern.test(text))?.[1] ?? fallback;
}
