import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export default function NotFound() {
  return (
    <PageHeader title="We cannot find that page" lead="It may have moved, or the link may be wrong.">
      <Link href="/" className="btn-primary">Go to the home page</Link>
      <Link href="/products" className="btn-secondary">See the modules</Link>
    </PageHeader>
  );
}
