import TextPage from "@/components/TextPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Terms of Service", "The terms for using the Vishray Technologies website and services.", "/terms");

const sections = [
  {
    title: "Using this website",
    text: "By using vishray.me you agree to these terms. If you do not agree with them, please do not use the site.",
  },
  {
    title: "Our services",
    text: "Vishray Technologies provides business software, websites and mobile apps. The price, timeline and scope of each project are written in a separate agreement signed by both sides.",
  },
  {
    title: "Ownership of content",
    text: "The text, designs, logos and pictures on this site belong to Vishray Technologies or its licensors, and are protected by copyright and other laws.",
  },
  {
    title: "What you must not do",
    list: [
      "Use the site for anything illegal or without permission.",
      "Try to get into parts of our systems that you are not allowed to use.",
      "Send us false or misleading information.",
    ],
  },
  {
    title: "Limit of liability",
    text: "Vishray Technologies is not liable for special or consequential losses that come from using, or not being able to use, this site or our services.",
  },
  {
    title: "Law",
    text: "These terms follow the laws of India.",
  },
];

export default function TermsOfServicePage() {
  return <TextPage title="Terms of Service" updated="31 December 2026" sections={sections} />;
}
