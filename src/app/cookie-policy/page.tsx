import TextPage from "@/components/TextPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Cookie Policy", "How the Vishray Technologies website uses cookies.", "/cookie-policy");

const sections = [
  {
    title: "What cookies are",
    text: "Cookies are small files that a website can save in your browser, for example to remember a setting.",
  },
  {
    title: "What we use",
    text: "This website does not use advertising or tracking cookies.",
  },
  {
    title: "Links to other services",
    text: "If you open WhatsApp or another service from this site, that service may use its own cookies.",
  },
  {
    title: "Your control",
    text: "You can see and delete cookies in your browser's settings at any time.",
  },
];

export default function CookiePolicyPage() {
  return <TextPage title="Cookie Policy" updated="31 December 2026" sections={sections} />;
}
