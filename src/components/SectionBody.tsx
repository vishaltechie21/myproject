import Link from "next/link";
import type { ContentSection } from "@/lib/content";

/** The text of a section, with its list, worked example and link. */
export default function SectionBody({ section }: { section: ContentSection }) {
  const { text, list, steps, example, link } = section;
  return (
    <div className="space-y-4 leading-relaxed text-muted">
      {text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {list && (
        <ul className="list-disc space-y-2 pl-5 marker:text-brand">
          {list.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
      {steps && (
        <ol className="list-decimal space-y-2 pl-6 marker:font-medium marker:text-brand">
          {steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      )}
      {example && (
        <div className="!mt-6 overflow-hidden rounded-xl border border-line bg-white">
          <table className="w-full text-left">
            <caption className="border-b border-line bg-paper px-5 py-3 text-left font-medium text-ink">{example.title}</caption>
            <tbody className="divide-y divide-line">
              {example.rows.map(([label, value], index) => (
                <tr key={label} className={example.isSum && index === example.rows.length - 1 ? "font-semibold text-ink" : "font-normal"}>
                  <th scope="row" className="px-5 py-3 [font-weight:inherit]">{label}</th>
                  <td className="px-5 py-3 text-right tabular-nums">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {example.note && <p className="border-t border-line px-5 py-3 text-sm">{example.note}</p>}
        </div>
      )}
      {link && <p><Link href={link.href} className="link">{link.label}</Link></p>}
    </div>
  );
}
