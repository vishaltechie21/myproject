import { BedDouble, Building2, Calculator, Factory, Users, type LucideIcon } from "lucide-react";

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
  /** Entry price in rupees per month, before GST, and what it covers. */
  price: { perMonth: number; includes: string };
  /** A short narrated tour recorded on the real screens. */
  video: { src: string; poster: string; seconds: number };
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

const shot = (name: string, title: string, text: string): ProductShot => ({ src: `/screens/${name}.webp`, title, text });
const video = (name: string, seconds: number) => ({ src: `/videos/${name}.mp4`, poster: `/videos/${name}.webp`, seconds });

/**
 * The modules of the Vishray software. The navbar, home page, footer, sitemap
 * and product pages all read this list. Add a feature here only once it works
 * in the software: menu entries that are still placeholders stay out.
 */
export const products: Product[] = [
  {
    slug: "hospital",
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
    video: video("hospital", 38),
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
    video: video("hrms", 48),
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
    video: video("factory", 61),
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
    name: "Real Estate CRM",
    shortName: "CRM",
    audience: "Builders, developers and channel partners",
    tagline: "Leads, calls, deals and unit inventory in one place.",
    description:
      "Capture leads from ads, portals and your website, assign them to the right agent, follow up by call or WhatsApp, and track every deal through to the booked unit.",
    icon: Building2,
    highlights: ["Lead capture and assignment", "Deal pipeline", "Calls and WhatsApp", "Project and unit inventory"],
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
    video: video("crm", 44),
    shots: [
      shot("crm-leads", "All your leads in one list", "See how many leads came from Meta, Google, Housing or your website, who is handling each one, and which have not been contacted yet."),
      shot("crm-units", "Every unit, by colour", "Open a tower and see which units are available, booked, on hold or registered. Your sales team stops asking the office."),
      shot("crm-whatsapp", "WhatsApp inside the CRM", "Read and answer customer messages next to the lead, so the whole conversation stays with the company."),
      shot("crm-deals", "Deals by stage", "Follow each deal from qualified to site visit, quotation, negotiation and booking."),
      shot("crm-calls", "Call history", "Incoming, outgoing and missed calls in one log, with the agent and the call length."),
      shot("crm-dashboard", "The day at a glance", "New leads, deals won and lost, open tasks and missed calls on the first screen."),
    ],
  },
  {
    slug: "accounts",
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
    video: video("accounts", 35),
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
