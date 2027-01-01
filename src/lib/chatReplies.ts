import { extraUserPrice, productHref, products, rupees } from "@/lib/products";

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
  [/\b(pric\w*|costs?|plans?|rates?|fees?)\b/, { content: `${products.map((item) => `${item.shortName} ${rupees(item.price.perMonth)}`).join(", ")} per month. Each extra user is ${rupees(extraUserPrice)} per month. GST is extra.`, link: { label: "See pricing", href: "/pricing" } }],
  [/\bvideos?\b/, { content: "Each module has a short video made on the real screens.", link: { label: "Watch the videos", href: "/demo" } }],
  [/hospital|clinic|patient|pharmacy|doctor|\blab\b/, productReply("hospital", "Hospital Management covers appointments, admissions, lab, pharmacy and billing on one patient record.")],
  [/\bloans?\b|\bdsa\b|\bnbfc\b/, { content: "Yes, our CRM suits loan agencies. It keeps loan enquiries in one list, shares them between agents and has calls, WhatsApp and follow-up tasks.", link: { label: "CRM for loan agencies", href: "/solutions/loan-agency-crm" } }],
  [/insurance|\bpolicy\b|\bpolicies\b/, { content: "Yes, our CRM suits insurance sales teams. It shares leads between advisors and has calls, WhatsApp and follow-up tasks.", link: { label: "CRM for insurance", href: "/solutions/insurance-crm" } }],
  [/factory|production|manufactur|footwear|garment|furniture|stock|dispatch|wages|job ?work/, productReply("factory", "Factory covers material stock, work orders stage by stage, dispatch with GST bills, job work and wages.")],
  [/hrms|\bhr\b|payroll|attendance|employee|salary|leave/, productReply("hrms", "HRMS covers hiring, attendance, leave, performance, payroll and assets, with a self-service portal for employees.")],
  [/account|invoice|voucher|ledger|balance sheet/, productReply("accounts", "Accounts covers vouchers, invoices and financial reports, and takes entries from Hospital, HRMS and CRM.")],
  [/call|dialer|ivr/, productReply("crm", "The CRM connects to calling platforms for IVR, click-to-call and call recording.")],
  [/\bcrm\b|real estate|property|builder|\bleads?\b|\bdeals?\b/, productReply("crm", "Our CRM covers leads, deals, calls and WhatsApp for builders, loan agencies, insurance companies and other sales teams. Builders also get unit inventory.")],
  [/website|hosting|design|mobile app|\bapp\b/, { content: "We also design, build and host websites, and build mobile apps.", link: { label: "See services", href: "/services" } }],
];

const fallback: ChatReply = {
  content: "Vishray ERP has five modules: Hospital, HRMS & Payroll, Factory, CRM and Accounts. Which one would you like to know about? For anything else, our team can help.",
  link: { label: "See all products", href: "/products" },
};

export function getChatReply(message: string): ChatReply {
  const text = message.toLowerCase();
  return replies.find(([pattern]) => pattern.test(text))?.[1] ?? fallback;
}
