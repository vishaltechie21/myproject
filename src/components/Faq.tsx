import type { ReactNode } from "react";
import { Plus } from "lucide-react";

export type FaqItem = { question: string; answer: ReactNode };

export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus className="h-5 w-5 shrink-0 text-brand transition-transform group-open:rotate-45" aria-hidden />
          </summary>
          <div className="max-w-2xl pb-6 leading-relaxed text-muted">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
