import PageHeader from "./PageHeader";
import { siteConfig } from "@/lib/site";

export type TextSection = { title: string; text?: string; list?: string[] };

type TextPageProps = {
  title: string;
  lead?: string;
  updated?: string;
  sections: TextSection[];
};

/** Layout for policies and other pages that are only text. */
export default function TextPage({ title, lead, updated, sections }: TextPageProps) {
  return (
    <>
      <PageHeader title={title} lead={lead ?? (updated && `Last updated: ${updated}`)} />
      <div className="wrap py-14 lg:py-16">
        <div className="max-w-2xl space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-semibold tracking-tight">{section.title}</h2>
              {section.text && <p className="mt-3 leading-relaxed text-muted">{section.text}</p>}
              {section.list && (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-brand">
                  {section.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
          <p className="border-t border-line pt-6 text-muted">
            Questions? Write to <a href={`mailto:${siteConfig.contact.email}`} className="link break-all">{siteConfig.contact.email}</a>
          </p>
        </div>
      </div>
    </>
  );
}
