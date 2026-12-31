"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import DemoButton from "./DemoButton";
import { productHref, products } from "@/lib/products";

const links = [
  { label: "Videos", href: "/demo" },
  { label: "Pricing", href: "/pricing" },
  { label: "Websites & apps", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [modulesOpen, setModulesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const modulesRef = useRef<HTMLDivElement>(null);

  // Close both menus after moving to another page.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setModulesOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!modulesOpen && !mobileOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!modulesRef.current?.contains(event.target as Node)) setModulesOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setModulesOpen(false);
      setMobileOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [modulesOpen, mobileOpen]);

  const linkClass = (href: string) =>
    `rounded-md px-3 py-2 text-[0.95rem] transition-colors hover:text-brand ${pathname.startsWith(href) ? "font-medium text-brand" : "text-ink"}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/vishray-mark.png" alt="" width={34} height={30} preload />
          <span className="text-xl font-semibold tracking-tight">Vishray</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <div ref={modulesRef} className="relative">
            <button
              type="button"
              aria-expanded={modulesOpen}
              aria-controls="modules-menu"
              onClick={() => setModulesOpen(!modulesOpen)}
              className={`flex cursor-pointer items-center gap-1 ${linkClass("/products")}`}
            >
              Modules <ChevronDown className={`h-4 w-4 transition-transform ${modulesOpen ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {modulesOpen && (
              <div id="modules-menu" className="absolute left-0 top-full mt-3 w-[26rem] rounded-xl border border-line bg-white p-2 shadow-[0_24px_60px_-20px_rgba(8,27,31,0.35)]">
                {products.map((product) => (
                  <Link key={product.slug} href={productHref(product)} className="flex items-start gap-3 rounded-lg p-3 hover:bg-paper">
                    <product.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                    <span>
                      <span className="block font-medium">{product.name}</span>
                      <span className="block text-sm text-muted">{product.audience}</span>
                    </span>
                  </Link>
                ))}
                <Link href="/products" className="mt-1 block rounded-lg border-t border-line p-3 text-sm font-medium text-brand hover:bg-paper">
                  See all modules
                </Link>
              </div>
            )}
          </div>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={linkClass(link.href)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <DemoButton className="btn-primary !px-4 !py-2 !text-[0.95rem]">Book a demo</DemoButton>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="cursor-pointer rounded-lg p-2 text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav aria-label="Mobile" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white px-5 pb-8 pt-3 lg:hidden">
          <p className="px-3 pb-1 pt-3 text-sm text-muted">Modules</p>
          {products.map((product) => (
            <Link key={product.slug} href={productHref(product)} className="flex items-center gap-3 rounded-lg px-3 py-3 font-medium hover:bg-paper">
              <product.icon className="h-5 w-5 text-brand" aria-hidden /> {product.name}
            </Link>
          ))}
          <div className="mt-3 border-t border-line pt-3">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="block rounded-lg px-3 py-3 hover:bg-paper">
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
