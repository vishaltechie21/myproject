import { BedDouble, Building2, Calculator, Users, type LucideIcon } from "lucide-react";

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
};

/**
 * The modules of the Vishray software. The navbar, home page, footer, sitemap
 * and product pages all read this list. Add a feature here only once it works
 * in the software: menu entries that are still placeholders stay out.
 */
export const products: Product[] = [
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
  },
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
  },
  {
    slug: "accounts",
    name: "Accounts",
    shortName: "Accounts",
    audience: "Accounts and finance teams",
    tagline: "Double-entry books, connected to your other modules.",
    description:
      "Record vouchers and invoices, and post entries from CRM, HRMS and Hospital into the same ledgers instead of typing them twice.",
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
    worksWith: "Takes entries from CRM, HRMS and Hospital.",
  },
];

export const productHref = (product: Product) => `/products/${product.slug}`;
