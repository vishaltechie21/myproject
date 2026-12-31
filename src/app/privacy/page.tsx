import TextPage from "@/components/TextPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Privacy Policy", "What information Vishray Technologies receives from this website and how it is used.", "/privacy");

const sections = [
  {
    title: "What this website collects",
    text: "This website has no accounts and does not store what you type in its forms. When you send the demo form, it opens WhatsApp or your email app with your details filled in. We receive them only when you press send.",
  },
  {
    title: "What we receive when you contact us",
    list: [
      "Your name and phone number.",
      "Your email address, if you write by email.",
      "What you tell us about your business.",
    ],
  },
  {
    title: "How we use it",
    list: [
      "To reply to you and arrange a demo.",
      "To prepare a quote.",
      "To send you updates, only if you ask for them.",
    ],
  },
  {
    title: "Other companies",
    text: "WhatsApp messages and emails pass through those services under their own privacy policies. Our hosting provider may keep basic technical records of visits, such as the IP address and the page opened.",
  },
  {
    title: "Data inside Vishray ERP",
    text: "If you use our software, the data you enter there is covered by the agreement between your company and us.",
  },
  {
    title: "Seeing or deleting your details",
    text: "Write to us and we will tell you what we have about you, correct it, or delete it.",
  },
  {
    title: "Changes",
    text: "If this policy changes, we will put the new version on this page with a new date.",
  },
];

export default function PrivacyPolicyPage() {
  return <TextPage title="Privacy Policy" updated="31 December 2026" sections={sections} />;
}
