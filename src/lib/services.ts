import { Database, Globe, Palette, Smartphone, type LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  /** Page title and main heading, in the words people search for. */
  seo: { title: string; heading: string };
  icon: LucideIcon;
  tagline: string;
  description: string;
  included: { title: string; text: string }[];
  steps: { title: string; text: string }[];
};

export const services: Service[] = [
  {
    slug: "web",
    seo: { title: "Website Design Company in Meerut", heading: "Website design and hosting" },
    name: "Websites",
    icon: Globe,
    tagline: "A website your customers can read, use and contact you from.",
    description: "We design, build and host websites for builders, hospitals, clinics, factories and other businesses.",
    included: [
      { title: "Works on every phone", text: "Most of your visitors will come from a phone, so we design for that screen first." },
      { title: "Enquiries that reach you", text: "Forms and buttons that open WhatsApp, a call or an email to your team." },
      { title: "Ready for Google search", text: "Page titles, descriptions, a sitemap and fast pages, so search engines can read the site." },
      { title: "Hosting and SSL", text: "We put the site online on your domain with a secure (https) connection." },
    ],
    steps: [
      { title: "Plan", text: "We agree on the pages, the text and the photos." },
      { title: "Design", text: "You see how it will look and tell us what to change." },
      { title: "Build", text: "We make the site and test it on phones and computers." },
      { title: "Go live", text: "We connect your domain and put the site online." },
    ],
  },
  {
    slug: "mobile",
    seo: { title: "Mobile App Development in Meerut", heading: "Mobile app development" },
    name: "Mobile apps",
    icon: Smartphone,
    tagline: "Android and iPhone apps, from first idea to the app stores.",
    description: "We build apps for your customers or your own staff with Flutter or React Native, so one project covers both Android and iPhone.",
    included: [
      { title: "Android and iPhone together", text: "One code base for both, which keeps the cost and the updates simpler." },
      { title: "Screens designed for you", text: "Every screen is drawn and approved before we start coding." },
      { title: "Online data", text: "The app connects to a server, so everyone sees the same up-to-date information." },
      { title: "Fingerprint or face sign-in", text: "Can be added where the phone supports it." },
    ],
    steps: [
      { title: "Discover", text: "We write down who will use the app and what they need to do." },
      { title: "Draw", text: "We make the screens so you can see the flow." },
      { title: "Build", text: "We develop the app and share test versions with you." },
      { title: "Launch", text: "We publish it on the Play Store and the App Store." },
    ],
  },
  {
    slug: "uiux",
    seo: { title: "UI/UX Design Services in Meerut", heading: "UI/UX design services" },
    name: "UI/UX design",
    icon: Palette,
    tagline: "Screens that people understand the first time.",
    description: "We design websites, apps and business software, and hand over files your developers can build from.",
    included: [
      { title: "User flow", text: "The steps a person takes to finish a task, with the extra ones removed." },
      { title: "Clickable prototype", text: "Try the design on your own phone before any code is written." },
      { title: "Consistent look", text: "One set of colours, text sizes and buttons used on every screen." },
      { title: "Easy to read", text: "Good contrast, clear labels and buttons that are large enough to tap." },
    ],
    steps: [
      { title: "Listen", text: "We learn who uses the product and where they get stuck." },
      { title: "Sketch", text: "We draw simple layouts and choose a direction with you." },
      { title: "Design", text: "We finish the screens and the prototype." },
      { title: "Hand over", text: "Your developers get the files, sizes and colours." },
    ],
  },
  {
    slug: "crm",
    seo: { title: "Custom CRM Development", heading: "Custom CRM development" },
    name: "Custom CRM",
    icon: Database,
    tagline: "A CRM shaped around the way your team already works.",
    description: "If our ready-made Real Estate CRM is close but not exact, we can build or adapt one for your process.",
    included: [
      { title: "Your own stages", text: "Lead and deal stages with the names and order your team uses." },
      { title: "Your own reports", text: "Dashboards that show the numbers you check every day." },
      { title: "Connections", text: "WhatsApp, calling platforms, ad accounts and website forms." },
      { title: "Access by role", text: "Each person sees only what their job needs." },
    ],
    steps: [
      { title: "Understand", text: "We sit with your team and note how leads move today." },
      { title: "Plan", text: "We agree on the screens, the fields and the reports." },
      { title: "Build", text: "We develop in parts, and you check each part." },
      { title: "Support", text: "We help your team after launch and make changes when needed." },
    ],
  },
];

export const serviceHref = (service: Service) => `/services/${service.slug}`;
