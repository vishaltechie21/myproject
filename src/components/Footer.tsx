import React from 'react';
import Link from 'next/link';
import { productHref, products } from '@/lib/products';
import { siteConfig } from '@/lib/site';
import { Rocket, Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Our Services', href: '/services' },
        { label: 'Managed Websites', href: '/websites' },
        { label: 'Insights & Blog', href: '/blog' },
        { label: 'Help Center', href: '/help-center' },
      ],
    },
    {
      title: 'Products',
      links: products.map((product) => ({ label: product.name, href: productHref(product) })),
    },
    {
      title: 'Services',
      links: [
        { label: 'CRM Development', href: '/services/crm' },
        { label: 'Mobile Apps', href: '/services/mobile' },
        { label: 'Web Development', href: '/services/web' },
        { label: 'UI/UX Design', href: '/services/uiux' },
        { label: 'Industry Solutions', href: '/solutions' },
      ],
    },
  ];

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: 'https://facebook.com' },
    { icon: <Twitter className="w-5 h-5" />, href: 'https://twitter.com' },
    { icon: <Linkedin className="w-5 h-5" />, href: 'https://linkedin.com' },
  ];

  return (
    <footer className="bg-slate-50 border-t border-success/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-success p-1.5 rounded-lg">
                <Rocket className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">
                Vishray Technologies
              </span>
            </Link>
            <p className="text-slate-600 text-sm leading-relaxed max-w-xs">
              Building smart digital solutions for businesses worldwide. We deliver fast, affordable, and reliable tech solutions.
            </p>
            <div className="flex space-x-4 pt-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-success/10 text-success hover:bg-success hover:text-white transition-all transform hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="text-slate-900 font-bold text-sm uppercase tracking-wider mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-600 hover:text-success transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info */}
          <div>
            <h3 className="text-slate-900 font-bold text-sm uppercase tracking-wider mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm text-slate-600">
                <Mail className="w-5 h-5 text-success flex-shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-success">{siteConfig.contact.email}</a>
              </li>
              <li className="flex items-start space-x-3 text-sm text-slate-600">
                <Phone className="w-5 h-5 text-success flex-shrink-0" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-start space-x-3 text-sm text-slate-600">
                <MapPin className="w-5 h-5 text-success flex-shrink-0" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-slate-500 space-y-4 md:space-y-0 text-center md:text-left">
          <p>© {currentYear} Vishray Technologies. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-success transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-success transition-colors">Terms of Service</Link>
            <Link href="/cookie-policy" className="hover:text-success transition-colors">Cookie Policy</Link>
            <Link href="/security" className="hover:text-success transition-colors">Security</Link>
            <Link href="/disclaimer" className="hover:text-success transition-colors">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
