import type { ContentSection } from "./content";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  /** Opening lines: say what the reader will get. */
  intro: string;
  sections: ContentSection[];
  date: string;
  updatedAt?: string;
  image?: { src: string; alt: string };
  related: { label: string; href: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "crm-logic-for-real-estate-teams",
    title: "How real estate teams can follow up on leads faster",
    excerpt: "What to record for every property lead, who should call first, a simple follow-up plan for two weeks, and four numbers to check each Monday.",
    intro:
      "A buyer who fills a form on a property portal has usually filled two or three more. The first useful call has the best chance of becoming a site visit. This is a plan a small sales team can start using this week, with a register, a sheet or a CRM.",
    sections: [
      {
        title: "Record five things for every lead",
        text: ["Most follow-up fails because the next person does not know what was said. Keep the record short enough that people fill it in."],
        list: [
          "Source: which ad, portal, board or person sent them.",
          "Project and type: 2 BHK in which tower, or a plot of what size.",
          "Budget, as a range.",
          "When they want to buy: now, in three months, or only looking.",
          "Next step, with a date. A lead without a date is a lead nobody will call.",
        ],
      },
      {
        title: "Give each lead one owner",
        text: [
          "When a lead goes to a WhatsApp group, everyone thinks someone else has called. Decide the rule once: by project, by source or by turn. Then every new lead has one name against it.",
          "Also decide what happens when that person is on leave or does not call. A simple rule is enough, for example: if there is no call by the end of the hour, the team leader gives it to someone else.",
        ],
      },
      {
        title: "What to say on the first call",
        text: ["The first call is to learn, not to sell. Three questions are enough: what are you looking for, by when, and have you seen anything you liked? End with one clear next step."],
        list: [
          "They are ready: fix a day and time for the site visit on the same call.",
          "They are comparing: send the floor plan and price of one matching unit, not the whole brochure.",
          "They did not answer: send a short WhatsApp message with your name, the project and one question.",
        ],
      },
      {
        title: "A two-week follow-up plan",
        text: ["Many leads do not answer the first time. Plan the next tries on the first day so nobody has to remember them."],
        example: {
          title: "One lead, two weeks",
          rows: [
            ["Day 1", "Call. If no answer, WhatsApp message"],
            ["Day 2", "Call at a different time of day"],
            ["Day 4", "Send one matching unit with price"],
            ["Day 7", "Call and offer two site visit slots"],
            ["Day 14", "Last call, then mark for next month or close"],
          ],
          note: "Stop when the person asks you to. Mark them as not interested so nobody calls again.",
        },
      },
      {
        title: "Four numbers to check every Monday",
        text: ["Do not wait for the end of the month. These four take ten minutes and show where leads are being lost."],
        list: [
          "New leads that nobody has called yet.",
          "Leads whose next step date has passed.",
          "Site visits fixed, and how many people came.",
          "Bookings by source, so you know which ad or portal to keep paying for.",
        ],
      },
      {
        title: "Where a CRM helps",
        text: [
          "You can do all of this on paper with ten leads a week. With a hundred, things slip. A CRM brings leads from ads, portals and your website into one list, gives each one to an agent by rule, and keeps the calls and WhatsApp messages next to the name.",
          "In the Vishray Real Estate CRM, the lead list shows the source, the agent and the leads nobody has contacted. Open tasks and missed calls are on the first screen.",
        ],
      },
    ],
    date: "2026-03-01",
    updatedAt: "2026-12-31",
    image: { src: "/screens/crm-leads.webp", alt: "CRM lead list with leads from Meta, Google, Housing and the website, and the agent for each one" },
    related: [{ label: "See the Real Estate CRM", href: "/products/crm" }, { label: "Prices", href: "/pricing" }],
  },
  {
    slug: "website-speed-that-converts",
    title: "A faster website brings more enquiries",
    excerpt: "How to test your website's speed for free, what the three main scores mean, and the fixes to ask your developer for first.",
    intro:
      "Most of your visitors open your website on a phone, often on a weak connection. If the page is slow or jumps around, some leave before they see your number. You can check this yourself in five minutes, without knowing any code.",
    sections: [
      {
        title: "Test it in five minutes",
        text: ["Do this for your home page and for the page your ads point to. They are often not the same."],
        steps: [
          "Open PageSpeed Insights, a free Google tool, and type your page address.",
          "Look at the Mobile tab first, not Desktop.",
          "Write down the score and the three numbers explained below.",
          "Then open the page on an ordinary phone with Wi-Fi switched off, and count the seconds until you can read and tap.",
        ],
      },
      {
        title: "The three numbers that matter",
        text: ["Google calls these Core Web Vitals. The values below are what Google counts as good."],
        example: {
          title: "Good values",
          rows: [
            ["Largest Contentful Paint: the main picture or heading is visible", "2.5 seconds or less"],
            ["Interaction to Next Paint: the page reacts to a tap", "200 milliseconds or less"],
            ["Cumulative Layout Shift: things do not jump while loading", "0.1 or less"],
          ],
        },
      },
      {
        title: "Why most small business websites are slow",
        text: ["The reason is usually one of these, in this order."],
        list: [
          "Pictures straight from the camera. A photo of 5 MB can often be 200 KB with no visible difference on a phone.",
          "A slider at the top with five big images, when people see only the first.",
          "A video that starts by itself.",
          "Too many add-ons: chat boxes, pop-ups, trackers and unused plugins.",
          "Cheap hosting that takes a second or more before it sends anything.",
        ],
      },
      {
        title: "What to ask your developer for",
        text: ["You can copy this list into a message. Each point is normal work, and most take less than a day."],
        list: [
          "Save pictures as WebP or AVIF, in the size they are shown.",
          "Load the first picture straight away and the ones further down only when the visitor scrolls.",
          "Keep space for every picture and advert, so the text does not jump.",
          "Load videos only after a click.",
          "Remove add-ons nobody uses.",
          "Send me the PageSpeed result before and after.",
        ],
      },
      {
        title: "Speed is not enough: make contact easy",
        text: [
          "A fast page that hides the phone number still loses the enquiry. On a phone, the visitor should see what you do, where you are and how to contact you without scrolling much.",
          "Keep the form short. Name, phone number and one question are enough to call back. Make the phone number and WhatsApp button work with one tap, and test them yourself once a month.",
        ],
      },
      {
        title: "Check again every three months",
        text: ["Websites become slow little by little, with each new picture and add-on. Put a date in your calendar, run the same test and compare it with the numbers you wrote down."],
      },
    ],
    date: "2026-02-14",
    updatedAt: "2026-12-31",
    related: [{ label: "See website services", href: "/services/web" }, { label: "Contact us", href: "/contact" }],
  },
  {
    slug: "automation-for-finance-operations",
    title: "Repeated work a finance team can hand to software",
    excerpt: "How to find the work your accounts team types twice, a salary posting example with real figures, and what a person should still check.",
    intro:
      "Accounts teams rarely lose time on difficult work. They lose it on typing the same salary, bill or collection a second time, and on finding the mistake that came from it. This article helps you find that work, and shows one example from start to finish.",
    sections: [
      {
        title: "Find the work first",
        text: ["For one week, ask each person to note every time they copy a number from one place to another. You will get a list like this one."],
        list: [
          "Salary totals from the HR sheet into the accounts.",
          "The day's collection from the counter into the cash book.",
          "Supplier bills typed once for stock and again for payment.",
          "TDS worked out by hand for each brokerage or doctor payment.",
          "Reminders to customers whose payment is late.",
        ],
      },
      {
        title: "Choose what to start with",
        text: ["Pick one task that happens often, follows the same rule every time, and causes trouble when it is wrong. Salary posting is a good first choice: it comes every month, and the rule does not change."],
      },
      {
        title: "Example: salary for one month",
        text: ["Someone in HR finishes the salary for the month. Without a link, an accountant types these totals into a journal entry and checks that both sides match. With a link, the entry is prepared from the approved salary, and the accountant only checks and posts it."],
        example: {
          title: "Journal entry for one month's salary",
          rows: [
            ["Gross salary, debit", "₹5,00,000"],
            ["PF deducted from staff, credit", "₹36,000"],
            ["ESI deducted from staff, credit", "₹1,500"],
            ["TDS on salary, credit", "₹12,500"],
            ["Salary payable, credit", "₹4,50,000"],
          ],
          note: "The four credits add up to ₹5,00,000, the same as the debit. The employer's own share of PF and ESI is a separate entry.",
        },
      },
      {
        title: "Put the due dates in one place",
        text: ["Late fees often come from a date nobody was watching. These are the usual monthly dates for many small companies. Yours may differ, so check them with your chartered accountant."],
        example: {
          title: "Usual monthly dates",
          rows: [
            ["TDS deposit for the month before", "7th"],
            ["GSTR-1, for monthly filers", "11th"],
            ["PF and ESI for the month before", "15th"],
            ["GSTR-3B, for monthly filers", "20th"],
          ],
          note: "TDS for March has a later date, 30 April.",
        },
      },
      {
        title: "What a person should still do",
        text: ["Software is good at adding and copying. It does not know that a bill is fake or that a rate has changed. Keep these with people."],
        list: [
          "Approve the salary and every large payment.",
          "Look at the entry before it is posted.",
          "Match the bank statement at the end of the month.",
          "Confirm tax rates and limits with your chartered accountant when the rules change.",
        ],
      },
      {
        title: "How Vishray Accounts does it",
        text: ["Approved salary runs come from HRMS into a list. You open the preview, see the debit and credit lines, and post. Hospital collections, doctor payouts, bookings and brokerage come in the same way from their own modules, so each entry shows where it came from."],
      },
    ],
    date: "2026-01-20",
    updatedAt: "2026-12-31",
    image: { src: "/screens/accounts-payroll.webp", alt: "Payroll posting list with salary runs, deductions, net pay and a button to post each one" },
    related: [{ label: "See the Accounts module", href: "/products/accounts" }, { label: "See HRMS & Payroll", href: "/products/hrms" }],
  },
];

const WORDS_PER_MINUTE = 200;

/** Counted from the text, so it is always true. */
export function readingTime({ intro, sections }: BlogPost) {
  const text = [intro, ...sections.flatMap(({ title, text, list = [], steps = [], example }) => [title, ...text, ...list, ...steps, ...(example ? [example.title, ...example.rows.flat(), example.note ?? ""] : [])])].join(" ");
  return `${Math.max(1, Math.round(text.split(/\s+/).length / WORDS_PER_MINUTE))} min read`;
}

export const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
