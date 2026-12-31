"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Screen from "./Screen";
import { productHref, products } from "@/lib/products";

/** The five modules as tabs. Each tab swaps in that module's real screen. */
export default function ModuleTour() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const product = products[active];
  const cover = product.shots[0];

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (active + step + products.length) % products.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Modules" onKeyDown={onKeyDown} className="-mx-5 flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
        {products.map((item, index) => (
          <button
            key={item.slug}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            id={`tab-${item.slug}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls="module-panel"
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-t-lg border border-b-0 px-4 py-3 font-medium transition-colors sm:px-5 ${
              index === active ? "border-line bg-white text-brand" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            <item.icon className="h-4.5 w-4.5" aria-hidden /> {item.shortName}
          </button>
        ))}
      </div>
      <div id="module-panel" role="tabpanel" aria-labelledby={`tab-${product.slug}`} className="overflow-hidden rounded-b-xl rounded-tr-xl border border-line bg-white shadow-[0_30px_80px_-36px_rgba(8,27,31,0.45)]">
        <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-pretty"><span className="font-medium">{cover.title}.</span> <span className="text-muted">{product.tagline}</span></p>
          <Link href={productHref(product)} className="link shrink-0">
            {product.name} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <Screen key={cover.src} src={cover.src} alt={`${product.name} screen: ${cover.title}`} eager sizes="(max-width: 640px) 134vw, (max-width: 1152px) 100vw, 1088px" className="!rounded-none !border-0 !shadow-none" />
      </div>
    </div>
  );
}
