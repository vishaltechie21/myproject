import Image from "next/image";
import Link from "next/link";
import { productHref, products } from "@/lib/products";
import { serviceHref, services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

const columns = [
  { title: "Modules", links: products.map((product) => ({ label: product.name, href: productHref(product) })) },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Videos", href: "/demo" },
      { label: "Pricing", href: "/pricing" },
      { label: "Blog", href: "/blog" },
      { label: "Help", href: "/help-center" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      ...services.map((service) => ({ label: service.name, href: serviceHref(service) })),
      { label: "By type of business", href: "/solutions" },
    ],
  },
];

const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookie-policy" },
  { label: "Security", href: "/security" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Sitemap", href: "/sitemap" },
];

export default function Footer() {
  const { email, phone, address } = siteConfig.contact;
  return (
    <footer className="bg-night text-white">
      <div className="wrap py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
                <Image src="/vishray-mark.png" alt="" width={26} height={23} />
              </span>
              <span className="text-xl font-semibold tracking-tight">{siteConfig.product}</span>
            </div>
            <address className="mt-5 space-y-2 not-italic text-slate-300">
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="block hover:text-white">{phone}</a>
              <a href={`mailto:${email}`} className="block break-all hover:text-white">{email}</a>
              <span className="block">{address}</span>
            </address>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-medium">{column.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-slate-300 hover:text-white">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-slate-400 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((link) => (
              <li key={link.href}><Link href={link.href} className="hover:text-white">{link.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
