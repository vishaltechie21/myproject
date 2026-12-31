import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  lead?: string;
  children?: ReactNode;
};

export default function PageHeader({ title, lead, children }: PageHeaderProps) {
  return (
    <section className="border-b border-line bg-paper">
      <div className="wrap py-14 sm:py-20">
        <h1 className="h-page max-w-4xl">{title}</h1>
        {lead && <p className="lead mt-5 max-w-2xl">{lead}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
