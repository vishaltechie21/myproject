import { BedDouble, Calculator, Factory, Handshake, Users, type LucideIcon } from "lucide-react";
import type { ContentSection } from "./content";

export type ProductMenu = {
  title: string;
  items: string[];
};

export type Product = {
  slug: string;
  name: string;
  /** Short name for menus and footers. */
  shortName: string;
  audience: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  /** Four headline features, shown on cards. */
  highlights: string[];
  /** The module's menus, as they appear in the software. */
  menus: ProductMenu[];
  worksWith: string;
  /** What people type into Google: the page title, main heading and search description. If a price changes, change it here too. */
  seo: { title: string; heading: string; description: string };
  /** Entry price in rupees per month, before GST, and what it covers. */
  price: { perMonth: number; includes: string };
  /** Longer answers to what buyers search for. */
  topics: ContentSection[];
  /** A short narrated tour recorded on the real screens. `alt` describes the poster. */
  video: { src: string; poster: string; seconds: number; alt: string };
  /** Real screens of the software, filled with demo data. The first one is the cover. */
  shots: ProductShot[];
};

export type ProductShot = {
  src: string;
  title: string;
  text: string;
};

/** Added to any module, per user per month. */
export const extraUserPrice = 45;

export const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

/** The CRM is sold in plans. The pricing page and the CRM page both read this. */
export const crmPlans = [
  { name: "Starter", price: rupees(1499), text: "For small teams that work from a lead list.", features: ["5 users included", "Lead management", "Click-to-call", "WhatsApp", `${rupees(extraUserPrice)} per month for each extra user`], cta: "Start with Starter" },
  { name: "Professional", price: rupees(4999), text: "For larger sales teams that run ads.", features: ["Unlimited users", "Lead scoring", "Call recording and call reports", "Meta Ads leads", "Unit inventory for builders"], cta: "Start with Professional" },
  { name: "Enterprise", price: "Custom", text: "For large companies with their own needs.", features: ["Multiple projects", "Custom integrations", "Your own branding", "Dedicated relationship manager"], cta: "Ask for a quote" },
];

const shot = (name: string, title: string, text: string): ProductShot => ({ src: `/screens/${name}.webp`, title, text });
const video = (name: string, seconds: number, alt: string) => ({ src: `/videos/${name}.mp4`, poster: `/videos/${name}.webp`, seconds, alt });

/**
 * The modules of the Vishray software. The navbar, home page, footer, sitemap
 * and product pages all read this list. Add a feature here only once it works
 * in the software: menu entries that are still placeholders stay out.
 */
export const products: Product[] = [
  {
    slug: "hospital",
    seo: {
      title: "Hospital Management Software in India",
      heading: "Hospital Management Software",
      description: "OPD, IPD, bed board, lab, pharmacy and GST billing on one patient record. Hospital software at ₹3,999 per month for 15 users. Book a free demo.",
    },
    name: "Hospital Management",
    shortName: "Hospital",
    audience: "Hospitals, clinics, labs and pharmacies",
    tagline: "OPD, IPD, lab, pharmacy and billing on one patient record.",
    description:
      "Register a patient once and carry the same record through appointments, prescriptions, admission, lab tests, medicines and the final bill.",
    icon: BedDouble,
    highlights: ["Appointments and OPD queue", "Admissions and bed board", "Lab orders and results", "Pharmacy and billing"],
    menus: [
      { title: "Front Desk", items: ["Today's queue", "Register patient", "Appointments", "Appointment calendar", "Doctor's My Day"] },
      { title: "Patients", items: ["Patient records", "Prescriptions", "Follow-ups"] },
      { title: "In-Patient (IPD)", items: ["Admissions", "Bed board", "Wards"] },
      { title: "Laboratory", items: ["Lab worklist", "Lab orders", "Lab tests"] },
      { title: "Pharmacy", items: ["Billing counter", "Dispense medicine", "Medicines and stock", "Purchase bills", "Suppliers", "Low and expiring stock", "Drug register"] },
      { title: "Billing", items: ["Invoices", "Outstanding dues", "Sales and GST reports", "Revenue summary"] },
      { title: "Doctors & Staff", items: ["Doctors and schedules", "Departments", "Staff logins"] },
    ],
    worksWith: "Daily revenue, TPA claims and doctor payouts can be posted to Accounts.",
    price: { perMonth: 3999, includes: "15 users" },
    topics: [
      {
        title: "A live bed board for every ward",
        text: [
          "The bed board shows each bed by ward: general, ICU, maternity, private or any ward you add. Green is free, red is occupied, yellow is reserved and grey is out of service. An occupied bed shows the patient's name.",
          "The front desk can answer \"is a bed free?\" without calling the ward. When a patient is admitted, moved or discharged, the board changes with it.",
        ],
      },
      {
        id: "doctor-payouts",
        title: "Visiting doctor payouts with TDS",
        text: [
          "With the Accounts module, you can pay visiting and consultant doctors from a list. It shows what was billed under each doctor's name, what has been paid so far, and whether the yearly TDS limit has been crossed.",
          "Enter the fee and the software takes off TDS under Section 194J, 10% unless you change it. It posts the fee, the TDS to deposit and the net payment as one voucher.",
        ],
        example: {
          title: "One payment to a visiting doctor", isSum: true,
          rows: [["Professional fee", "₹80,000"], ["TDS at 10%", "₹8,000"], ["Paid to the doctor", "₹72,000"]],
          note: "TDS applies when fees to one doctor cross ₹50,000 in the year. From 1 April 2026 this rule is in Section 393 of the Income-tax Act, 2025. Confirm the rate with your chartered accountant.",
        },
        link: { label: "See the Accounts module", href: "/products/accounts" },
      },
    ],
    video: video("hospital", 38, "Hospital bed board with free, occupied and reserved beds in each ward"),
    shots: [
      shot("hospital-beds", "A live bed board", "Green is free, red is occupied, yellow is reserved. See every ward without walking to it."),
      shot("hospital-billing", "A fast pharmacy counter", "Scan or type a medicine, take cash, card or UPI, and print the bill or send it on WhatsApp."),
      shot("hospital-dashboard", "Today at the front desk", "Patients, appointments, the OPD queue, revenue and outstanding dues on one screen."),
      shot("hospital-stock", "Medicines and expiry", "Stock, low stock and the nearest expiry date for each medicine."),
      shot("hospital-admissions", "Admissions", "Admit, transfer and discharge patients, with the full bed history."),
      shot("hospital-reports", "Sales reports", "What was billed, what was collected and what is still pending, day by day."),
    ],
  },
  {
    slug: "hrms",
    seo: {
      title: "HRMS & Payroll Software with PF, ESI",
      heading: "HRMS & Payroll Software",
      description: "Attendance, leave, payslips, Form 16 and PF, ESI and PT reports in one HRMS. ₹1,995 per month for 50 employees, GST extra. Book a free demo.",
    },
    name: "HRMS & Payroll",
    shortName: "HRMS",
    audience: "HR and payroll teams",
    tagline: "From job application to final exit, with payroll in between.",
    description:
      "Manage hiring, attendance, leave, performance, payroll and company assets, and give every employee a self-service portal for their own requests and payslips.",
    icon: Users,
    highlights: ["Attendance and leave", "Payroll, payslips and Form 16", "Hiring and onboarding", "Employee self-service"],
    menus: [
      { title: "Dashboard & Notices", items: ["HR dashboard", "Employees", "Departments", "Notices"] },
      { title: "Self Service", items: ["Attendance and leave", "Pay and loans", "Documents and requests", "Helpdesk", "Company directory", "Approvals inbox"] },
      { title: "Attendance", items: ["Attendance records", "Manual attendance", "Working schedules", "Today's summary"] },
      { title: "Leaves", items: ["Leave requests", "Leave balance", "Leave calendar", "Holidays", "Leave types and policies"] },
      { title: "Workforce & Boarding", items: ["HR directory", "Onboarding", "Offboarding", "Checklists"] },
      { title: "Performance", items: ["Employee performance", "Team performance", "Appraisal center"] },
      { title: "Recruitment", items: ["Hiring pipeline", "Job applications", "Create application"] },
      { title: "Documents & Tasks", items: ["Manage documents", "Team documents", "HR tasks"] },
      { title: "Payroll", items: ["Monthly run", "Salary setup", "Payslips", "Form 16", "PF, ESI and PT reports", "Bank advice"] },
      { title: "Assets", items: ["Asset register", "Assignments and returns", "Asset requests", "Maintenance and warranty", "Audits"] },
      { title: "Portal Setup", items: ["Branding", "Modules and access", "Announcements and policies", "Portal audit logs"] },
    ],
    worksWith: "Payroll, statutory dues and staff advances can be posted to Accounts.",
    price: { perMonth: 1995, includes: "50 employees" },
    topics: [
      {
        title: "Payroll for 50 employees",
        text: ["The monthly price covers 50 employees, not 50 office logins. Every one of them gets a login for attendance, leave and payslips. If you grow, you pay only for the extra people."],
        example: {
          title: "What you pay per month, before GST",
          rows: [["Up to 50 employees", "₹1,995"], ["60 employees (10 extra x ₹45)", "₹2,445"], ["100 employees (50 extra x ₹45)", "₹4,245"]],
        },
        link: { label: "All prices", href: "/pricing" },
      },
      {
        title: "Salary goes to the accounts without typing it again",
        text: [
          "When the salary for the month is approved in HRMS, it appears in the Accounts module. The accountant opens a preview, sees gross salary, PF, ESI, TDS and net pay as debit and credit lines, and posts it. The employer's share is posted as its own entry.",
          "You need both modules for this. HRMS also works on its own.",
        ],
        link: { label: "See the Accounts module", href: "/products/accounts" },
      },
      {
        title: "Payroll software from Meerut",
        text: ["Vishray Technologies is based in Modipuram, Meerut. If your office, school, hospital or factory is in or around the city, call +91 97609 10521 and tell us how many people you have and how you keep attendance today."],
        link: { label: "Address and contact", href: "/contact" },
      },
    ],
    video: video("hrms", 48, "Monthly attendance sheet with present, absent and leave marks for every employee"),
    shots: [
      shot("hrms-attendance", "The whole month on one sheet", "Present, absent, half day, leave and weekly off for every employee, in one view you can export to Excel."),
      shot("hrms-payslips", "Salary worked out, payslips ready", "Paid days, deductions and net pay for each person. Release payslips and download them as PDF."),
      shot("hrms-leaves", "Leave balances", "See how much leave each person has taken and what is left, for every leave type."),
      shot("hrms-portal", "A login for every employee", "Staff clock in, apply for leave, see payslips and raise requests on their own, from a laptop or phone."),
      shot("hrms-dashboard", "HR dashboard", "Who is present, who is on leave, what is pending, and the latest notices."),
    ],
  },
  {
    slug: "factory",
    seo: {
      title: "Footwear & Garment Factory ERP Software",
      heading: "Factory Management Software",
      description: "Work orders, material stock, job work challans, piece-rate wages and GST bills for footwear, garment and furniture units. ₹6,666 per month. Tally export.",
    },
    name: "Factory Management",
    shortName: "Factory",
    audience: "Footwear, garment, furniture and electronics units",
    tagline: "Stock, production, GST bills and wages for a working factory.",
    description:
      "Buy material, issue it to the floor, see how many pieces are at each stage, dispatch with a GST bill, and pay piece-rate or daily wages from the same entries.",
    icon: Factory,
    highlights: ["Material stock and purchase", "Work orders, stage by stage", "Dispatch and GST bills", "Job work and wages"],
    menus: [
      { title: "Stock & Buying", items: ["Factory dashboard", "Stock", "Purchase orders", "Goods receipts", "Material issues", "Stock and product counts"] },
      { title: "Production", items: ["Work orders", "Work done at each stage", "Rejects and rework"] },
      { title: "Selling", items: ["Customer orders", "Dispatches and GST bills", "Sales returns", "Labels with barcode", "Files for Tally"] },
      { title: "Job Work & Wages", items: ["Job work challans", "Job work receipts", "Piece-rate and daily wages", "Advances"] },
      { title: "Lists", items: ["Materials (Excel import)", "Products with colours and sizes", "Workers and job workers", "Stages", "Stores"] },
      { title: "Settings", items: ["Staff logins by role", "Factory settings", "Video lessons"] },
    ],
    worksWith: "Sales and purchase entries can be exported for Tally.",
    price: { perMonth: 6666, includes: "4 users" },
    topics: [
      {
        id: "job-work-challan",
        title: "What is a job work challan, and how do you make one?",
        text: [
          "A job work challan is the delivery paper that goes with material or half-finished goods when you send them to someone else for work such as stitching, printing or polishing. The goods are still yours, so it is not a sale bill. GST rules ask for a numbered challan with the date, both parties, and what was sent.",
          "Material should come back within one year, and machines within three years. If it does not, GST rules treat it as a sale from the day you sent it. Moulds, dies, jigs, fixtures and tools are outside this limit.",
          "In the Factory module, you make the challan from the work order:",
        ],
        steps: [
          "Click Send for job work, then choose the job worker and the stage.",
          "The pieces are filled in by size. Add the material that goes with them.",
          "Write the charge for each piece and the date the goods should be back. The date cannot be more than a year away.",
          "Print the challan. It has the job worker's address and GSTIN, but not your customer's name.",
          "When goods come back, receive them against the same challan. What is still outside stays on the list, and the charge to pay is worked out.",
        ],
      },
    ],
    video: video("factory", 61, "Factory work order showing pairs at each stage of work"),
    shots: [
      shot("factory-workorder", "See where every piece is", "Open a work order and see how many pieces are cut, stitched, finished or still waiting, size by size."),
      shot("factory-dashboard", "The floor at a glance", "Stock value, low material, open work orders, late orders and what is with job workers."),
      shot("factory-stock", "Material stock", "What is in stock, what is on order and what has gone below the reorder level."),
      shot("factory-dispatch", "Dispatch and GST bill", "Send part or all of an order, count the cartons and make the GST bill from the dispatch."),
      shot("factory-stages", "Your own stages", "Cutting, stitching, lasting, finishing, packing: set the stages your product really goes through."),
      shot("factory-wages", "Wages from the work done", "Piece-rate and daily wages, with advances taken off."),
    ],
  },
  {
    slug: "crm",
    seo: {
      title: "Real Estate, Loan & Insurance CRM Software",
      heading: "CRM software for real estate, loan and insurance teams",
      description: "Collect leads from ads, portals and your website, and follow up by call and WhatsApp. For builders, loan agencies and insurance teams, from ₹1,499 per month.",
    },
    name: "CRM",
    shortName: "CRM",
    audience: "Builders, loan agencies, insurance companies and other sales teams",
    tagline: "Leads, calls and WhatsApp in one place, for builders, loan agencies and insurance teams.",
    description:
      "Bring in leads from ads, your website or an Excel file, give each one to an agent, and follow up by call or WhatsApp. Builders can also track every unit in every tower.",
    icon: Handshake,
    highlights: ["Lead capture and assignment", "Deal pipeline", "Calls and WhatsApp", "Unit inventory for builders"],
    menus: [
      { title: "Leads", items: ["View leads", "Create lead", "Import leads", "Lead assignment rules"] },
      { title: "Deals", items: ["Deal pipeline", "Won deals", "Lost deals", "Reopen requests", "Unit release requests"] },
      { title: "Calls & Messages", items: ["Call history", "Live calls", "Missed calls", "Live WhatsApp messages"] },
      { title: "Tasks", items: ["Open tasks", "Closed tasks", "Task performance"] },
      { title: "Integrations", items: ["Meta Ads and Google Ads", "Housing.com and 99acres", "Calling platforms", "Website lead forms"] },
      { title: "WhatsApp", items: ["Templates", "Conversations", "Workflow builder"] },
      { title: "Google Ads", items: ["Dashboard", "Campaigns and ad groups", "Keywords and ads", "Conversions"] },
      { title: "Inventory", items: ["Inventory dashboard", "Projects", "Overdue units", "Overdue payments"] },
      { title: "Team & Partners", items: ["Team management", "Channel partners", "Independent agents", "Performance reports"] },
      { title: "Tools & Support", items: ["Support tickets", "Activity logs", "Print formats", "Active sessions"] },
    ],
    worksWith: "Bookings, brokerage and refunds can be posted to Accounts.",
    price: { perMonth: 1499, includes: "5 users" },
    topics: [
      {
        title: "Who uses it",
        text: ["The lead list, calls, WhatsApp, tasks and reports work the same way for any team that sells by talking to people."],
        list: [
          "Builders, developers and property dealers, who also get the unit inventory",
          "Loan agencies and DSAs that follow up on loan enquiries",
          "Insurance companies, brokers and agencies with a team of advisors",
          "Other businesses that get enquiries and call them back",
        ],
      },
      {
        title: "For builders: unit inventory, tower by tower",
        text: [
          "Add a project with its towers and units. Each tower opens as a coloured chart: available, booked, on hold or registered. The totals beside it show how many of each are left.",
          "Everyone sees the same chart, so two agents do not promise the same flat. When a deal is lost, the agent can ask for the unit to be released.",
        ],
      },
      {
        id: "plans",
        title: "Which plan has which feature?",
        text: ["This page shows the whole CRM. Some of it needs the Professional plan."],
        list: [
          `Starter, ${crmPlans[0].price} per month: lead management, click-to-call and WhatsApp, for 5 users.`,
          `Professional, ${crmPlans[1].price} per month: unit inventory, Meta Ads leads, call recording, call reports and lead scoring, for unlimited users.`,
          "Enterprise, custom price: multiple projects, custom integrations and your own branding.",
        ],
        link: { label: "Compare the plans", href: "/pricing#crm" },
      },
    ],
    video: video("crm", 46, "CRM lead list with the source, status and agent of each lead"),
    shots: [
      shot("crm-leads", "All your leads in one list", "See how many leads came from Meta, Google, your website or a property portal, who is handling each one, and which have not been contacted yet."),
      shot("crm-units", "For builders: every unit, by colour", "Open a tower and see which units are available, booked, on hold or registered. Your sales team stops asking the office."),
      shot("crm-whatsapp", "WhatsApp inside the CRM", "Read and answer customer messages next to the lead, so the whole conversation stays with the company."),
      shot("crm-deals", "Deals by stage", "Follow each deal from qualified to site visit, quotation, negotiation and booking."),
      shot("crm-calls", "Call history", "Incoming, outgoing and missed calls in one log, with the agent and the call length."),
      shot("crm-dashboard", "The day at a glance", "New leads, deals won and lost, open tasks and missed calls on the first screen."),
    ],
  },
  {
    slug: "accounts",
    seo: {
      title: "Accounting Software with RERA Escrow",
      heading: "Accounting Software",
      description: "Vouchers, invoices, trial balance, P&L and balance sheet, with RERA 70/30 escrow for builders and payroll posting from HRMS. ₹1,199 per month for 5 users.",
    },
    name: "Accounts",
    shortName: "Accounts",
    audience: "Accounts and finance teams",
    tagline: "Double-entry books, connected to your other modules.",
    description:
      "Record vouchers and invoices, and post entries from Hospital, HRMS and CRM into the same ledgers instead of typing them twice.",
    icon: Calculator,
    highlights: ["Vouchers and invoices", "Trial balance, P&L, balance sheet", "Payroll and hospital posting", "RERA escrow and brokerage"],
    menus: [
      { title: "Vouchers & Bills", items: ["Payment and receipt", "Contra and journal", "Sales invoice", "Credit note", "Purchase invoice", "Debit note"] },
      { title: "Real Estate", items: ["Demands and bookings", "RERA 70/30 escrow", "Brokerage (TDS 194H)", "Cancellations and refunds", "Marketing spend"] },
      { title: "HRMS & Payroll", items: ["Payroll posting", "Statutory dues (PF, ESI, TDS)", "Staff loans and advances", "Reimbursements"] },
      { title: "Hospital", items: ["Daily revenue sync", "Shift cash and counter close", "TPA and insurance claims", "Doctor payouts (194J)", "Pharmacy payables"] },
      { title: "Masters", items: ["Ledgers", "Account groups", "Banks", "Fixed assets"] },
      { title: "Reports", items: ["Trial balance", "Profit & loss", "Balance sheet"] },
    ],
    worksWith: "Takes entries from Hospital, HRMS and CRM.",
    price: { perMonth: 1199, includes: "5 users" },
    topics: [
      {
        id: "brokerage-tds",
        title: "Brokerage bills with TDS under Section 194H",
        text: [
          "When you pay a channel partner, you deduct TDS from the commission. In the brokerage screen, enter the partner and the amount. The software adds GST, takes off 2% TDS and shows the amount to pay before you save. One voucher records the expense, the GST credit, the TDS to deposit and the amount owed to the partner.",
        ],
        example: {
          title: "A brokerage bill of ₹1,00,000", isSum: true,
          rows: [["Brokerage", "₹1,00,000"], ["GST at 18%", "₹18,000"], ["TDS at 2% of the brokerage", "₹2,000"], ["To pay the partner", "₹1,16,000"]],
          note: "TDS applies when commission to one partner crosses ₹20,000 in the year, and you can switch it off for a bill below that. From 1 April 2026 this rule is in Section 393 of the Income-tax Act, 2025. Confirm the rate with your chartered accountant.",
        },
      },
      {
        title: "RERA 70/30 escrow for builders",
        text: ["Post a buyer's payment and the software puts 70% in the escrow ledger and 30% in the free ledger, with the buyer's TDS shown separately. The escrow screen keeps both balances and the list of receipts."],
        link: { label: "How it works, with an example", href: "/solutions/rera-escrow-accounting" },
      },
    ],
    video: video("accounts", 35, "Accounts dashboard with bank balance, receivables, payables and recent vouchers"),
    shots: [
      shot("accounts-dashboard", "Your money on one screen", "Bank balance, money to receive, money to pay and profit, with a count of the entries each module has sent."),
      shot("accounts-rera", "RERA 70/30 escrow", "For builders: see the escrow and free balances, booking advances and TDS on each receipt."),
      shot("accounts-payroll", "Payroll to accounts", "Approved salary runs come from HRMS. Preview the entry, then post it."),
      shot("accounts-invoices", "Sales invoices", "Record invoices and see which are posted, in draft or cancelled."),
      shot("accounts-trial-balance", "Trial balance", "Debits, credits and the difference, worked out from posted entries."),
    ],
  },
];

export const productHref = (product: Product) => `/products/${product.slug}`;
