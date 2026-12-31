import TextPage from "@/components/TextPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Disclaimer", "General disclaimer for the Vishray Technologies website.", "/disclaimer");

const sections = [
  {
    title: "General information",
    text: "The information on this site is for general use. We try to keep it correct and up to date, but we cannot promise that it is always complete or free of mistakes.",
  },
  {
    title: "Pictures and videos",
    text: "The screens shown on this site are from our software and use sample data. The names, amounts and phone numbers in them are not real. Screens may change as the software is improved.",
  },
  {
    title: "Results",
    text: "What a business gains from software depends on how it is used. We do not promise a particular result.",
  },
  {
    title: "Links to other sites",
    text: "This site may link to websites we do not run. We are not responsible for what they contain.",
  },
  {
    title: "Not professional advice",
    text: "Nothing on this site is legal, tax, financial or medical advice. Please ask a qualified professional.",
  },
];

export default function DisclaimerPage() {
  return <TextPage title="Disclaimer" updated="31 December 2026" sections={sections} />;
}
