import TextPage from "@/components/TextPage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("Security", "How access to your data is controlled in Vishray ERP.", "/security");

const sections = [
  {
    title: "A separate login for each person",
    text: "Every staff member signs in with their own account, so shared passwords are not needed.",
  },
  {
    title: "You decide who sees what",
    text: "Give each person access to the screens and actions their job needs. A telecaller does not need to see accounts, and a store keeper does not need to see salaries.",
  },
  {
    title: "A record of activity",
    text: "The CRM keeps activity logs and a list of active sessions, so an administrator can check who did what and who is signed in.",
  },
  {
    title: "Secure connection",
    text: "This website and our software open over https, which encrypts what travels between your browser and the server.",
  },
  {
    title: "Found a problem?",
    text: "If you notice something that looks unsafe, please write to us with the details and we will look into it.",
  },
];

export default function SecurityPage() {
  return <TextPage title="Security" lead="Your data is your business. These are the controls you get in Vishray ERP." sections={sections} />;
}
