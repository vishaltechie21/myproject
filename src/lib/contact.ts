import { siteConfig } from "@/lib/site";

const { whatsapp, email } = siteConfig.contact;

/** Where enquiries go. The site has no server, so the visitor's own app sends them. */
export const enquiryApp = whatsapp ? "WhatsApp" : "email";

/** A link that opens WhatsApp (or email, until a number is set) with the message filled in. */
export function enquiryUrl(message: string, subject = "Demo request") {
  const text = encodeURIComponent(message);
  return whatsapp
    ? `https://wa.me/${whatsapp}?text=${text}`
    : `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${text}`;
}
