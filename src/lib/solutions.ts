import type { FaqItem } from "@/components/Faq";
import type { ContentSection } from "./content";
import { extraUserPrice, products, rupees } from "./products";

export type Solution = {
  slug: string;
  /** Link text on other pages. */
  name: string;
  /** The module this page sells, then others that go with it. */
  modules: string[];
  seo: { title: string; heading: string; description: string };
  /** A short, direct answer to what the visitor searched for. */
  lead: string;
  cover: { name: string; alt: string; caption: string };
  sections: ContentSection[];
  faqs: (FaqItem & { answer: string })[];
};

const priceOf = (slug: string) => {
  const { price } = products.find((product) => product.slug === slug)!;
  return `${rupees(price.perMonth)} per month for ${price.includes}, before GST. Each extra user is ${rupees(extraUserPrice)} per month.`;
};

const SECTION_NUMBERS =
  "The screens use the section numbers of the Income-tax Act, 1961. From 1 April 2026 the same deductions are listed in Section 393 of the Income-tax Act, 2025.";

/** Pages for one kind of business or one job. Write only what the software does today. */
export const solutions: Solution[] = [
  {
    slug: "footwear",
    name: "Footwear factories",
    modules: ["factory", "hrms", "accounts"],
    seo: {
      title: "Footwear Manufacturing ERP Software",
      heading: "Footwear manufacturing ERP software",
      description: "Shoe factory management software: see pairs at cutting, stitching, lasting and packing, size by size, with job work, piece-rate wages and GST bills.",
    },
    lead: "Vishray Factory is shoe factory management software. It shows how many pairs are at cutting, stitching, lasting, finishing and packing, size by size, and uses the same entries for wages, material stock and the GST bill.",
    cover: { name: "factory-workorder", alt: "Shoe factory work order showing pairs at cutting, stitching, lasting, finishing and packing, by size", caption: "A work order for 40 pairs in sizes 7, 8 and 9. 39 are finished and one is waiting for cutting." },
    sections: [
      {
        title: "Know where every pair is",
        text: [
          "When you choose footwear at the start, the stages are already filled in: Cutting, Stitching, Lasting, Finishing and Packing. You can rename them, change the order or add your own.",
          "The supervisor opens the work order and enters the work done: which stage, which worker, and how many pairs are good, rejected or to be done again. The work order then shows how many pairs of each size are waiting at the next stage.",
        ],
        list: [
          "Sizes in the way you use them: 6 to 11, 39 to 44, or children's sizes",
          "Colours for each design",
          "A printed job card for the floor",
          "Entries from a phone, even when the internet is down. They are sent when it is back, as long as the page stays open.",
        ],
        shot: { name: "factory-stages", alt: "Shoe product setup with cutting, stitching, lasting, finishing and packing stages and a rate for each", caption: "Set the stages once for each product, with the rate paid at each one." },
      },
      {
        title: "Leather, soles and trims go down by themselves",
        text: [
          "Write once what one pair needs: upper leather in square feet, a pair of soles, lining, thread, a box. When the work of that stage is entered, the material is taken out of stock.",
          "Set a reorder level for each material and the stock list marks what is low. Your material list can come in from Excel, with the opening stock.",
        ],
        shot: { name: "factory-stock", alt: "Shoe factory material stock with nappa leather, soles, lining, thread and shoe boxes", caption: "Two materials are below their reorder level." },
      },
      {
        title: "Upper stitching outside: challan and receipt",
        text: [
          "If uppers go out for stitching, open the work order and send the pairs to a job worker. The software makes the delivery challan with the pairs, the material sent along, the rate and the date they should be back.",
          "When pairs return, receive them against the same challan. You can see what is still lying with each job worker, and the charge to pay is worked out from what came back.",
        ],
        link: { label: "What a job work challan is", href: "/products/factory#job-work-challan" },
      },
      {
        title: "Piece-rate wages from the same entries",
        text: ["Each stage of each design has its own rate. Because the supervisor has already entered who did the work, the wage sheet adds up the good pairs for every worker. You add days for daily workers and take off advances."],
        shot: { name: "factory-wages", alt: "Factory wage sheet list with number of workers and total wages", caption: "One wage sheet covers piece-rate and daily workers." },
        link: { label: "See how the wages are worked out", href: "/solutions/piece-rate-wages" },
      },
      {
        title: "Dispatch, GST bill and box labels",
        text: [
          "Send all or part of a customer order, count the cartons, and make the GST bill from that dispatch. You do not type the sizes and pairs again.",
          "Print box labels with a barcode, size, colour and MRP. If your product needs a BIS standard and licence number, there is a place for both. Sales and purchase entries can be exported for Tally.",
        ],
        shot: { name: "factory-dispatch", alt: "Shoe dispatch with 39 pairs in 2 cartons and its GST bill number", caption: "A dispatch of 39 pairs in 2 cartons, with its bill." },
      },
    ],
    faqs: [
      { question: "How do I track pairs at cutting, stitching and lasting?", answer: "Make a work order with the number of pairs in each size. After each stage, enter how many pairs are good. The work order shows how many pairs of each size are at every stage and how many have not started." },
      { question: "Can it handle left-over and rejected pairs?", answer: "Yes. For every entry you can write how many pairs were rejected or must be done again, with a reason such as hole or cut, colour difference or wrong size." },
      { question: "What does footwear ERP software cost?", answer: `The Factory module is ${priceOf("factory")}` },
      { question: "Can my accountant keep using Tally?", answer: "Yes. You can export the sales and purchase entries as files for Tally." },
    ],
  },
  {
    slug: "rera-escrow-accounting",
    name: "RERA 70/30 escrow accounting",
    modules: ["accounts", "crm"],
    seo: {
      title: "RERA 70/30 Escrow Accounting Software",
      heading: "RERA 70/30 escrow accounting software",
      description: "Split each customer receipt 70/30, record buyer TDS and booking advances, and see escrow and free balances in one place. With a worked example.",
    },
    lead: "Under RERA, a builder puts 70% of the money received from buyers into a separate bank account for that project. Vishray Accounts splits each receipt 70/30 when you post it and shows the escrow balance and the free balance.",
    cover: { name: "accounts-rera", alt: "RERA 70/30 escrow screen with escrow balance, free balance, buyer TDS and booking advances", caption: "Escrow balance, free balance, buyer TDS and booking advances, with the receipts below." },
    sections: [
      {
        title: "How the 70/30 rule works",
        text: [
          "Section 4(2)(l)(D) of the Real Estate (Regulation and Development) Act, 2016 says that 70% of the amounts received from buyers of a project must be kept in a separate account. That money is for the cost of construction and the cost of the land.",
          "The builder can take money out only in proportion to how much of the project is complete. Each withdrawal needs certificates from an engineer, an architect and a practising chartered accountant. The other 30% is free for other business use.",
          "States have their own forms and extra directions, so check the rules of your state authority.",
        ],
      },
      {
        title: "A worked example",
        text: ["A buyer has booked a flat worth ₹60 lakh and pays an instalment of ₹10 lakh. The flat is worth ₹50 lakh or more, so the buyer deducts 1% TDS and pays you the rest."],
        example: {
          title: "One instalment of ₹10,00,000", isSum: true,
          rows: [
            ["Instalment due", "₹10,00,000"],
            ["TDS deducted by the buyer, 1%", "₹10,000"],
            ["Money that reaches the bank", "₹9,90,000"],
            ["To the escrow account, 70%", "₹6,93,000"],
            ["Free balance, 30%", "₹2,97,000"],
          ],
          note: "The software splits the money that reaches the bank, after TDS. Ask your chartered accountant whether your state authority wants the 70% worked out on the full amount.",
        },
      },
      {
        title: "What you enter, and what the software posts",
        text: [
          "You enter the customer, the amount, the date and the bank reference. Tick whether it is a booking advance and whether the buyer deducted TDS. The software posts one balanced voucher: 70% to the escrow ledger, 30% to the free ledger, the TDS as money to claim, and the full amount against the customer.",
          "The TDS is the one buyers report on Form 26QB, under Section 194-IA.",
          SECTION_NUMBERS,
        ],
        shot: { name: "accounts-dashboard", alt: "Accounts dashboard with bank balance, receivables, payables and recent vouchers", caption: "The receipts also reach the dashboard, the trial balance and the balance sheet." },
      },
      {
        title: "Brokerage in the same books",
        text: ["When a channel partner sends a bill, post it from the brokerage screen. GST is added and TDS is taken off, so you see the amount to pay before you save."],
        link: { label: "See a brokerage TDS example", href: "/products/accounts#brokerage-tds" },
      },
    ],
    faqs: [
      { question: "How does the RERA 70/30 escrow account work for a builder?", answer: "70% of what buyers pay goes into a separate account for the project and can be used only for construction and land cost. It is withdrawn in step with the completed work, with certificates from an engineer, an architect and a chartered accountant. The other 30% is free to use." },
      { question: "Does the software make the withdrawal certificates?", answer: "No. The certificates come from your engineer, architect and chartered accountant. The software keeps the balances and the receipts they need to see." },
      { question: "Can I see each project separately?", answer: "The escrow screen shows one total for the company. If you have several registered projects, tell us on the demo so we can plan the accounts with you." },
      { question: "What does it cost?", answer: `The Accounts module is ${priceOf("accounts")}` },
    ],
  },
  {
    slug: "hospital-software-meerut",
    name: "Hospital software in Meerut",
    modules: ["hospital", "accounts", "hrms"],
    seo: {
      title: "Hospital Management Software in Meerut",
      heading: "Hospital management software in Meerut",
      description: "Hospital software from a Meerut company: OPD, IPD, bed board, lab, pharmacy and billing on one patient record, ₹3,999 per month for 15 users.",
    },
    lead: "Vishray Hospital is made by Vishray Technologies, a software company in Modipuram, Meerut. It covers OPD, IPD, beds, lab, pharmacy and billing for hospitals, nursing homes and clinics.",
    cover: { name: "hospital-dashboard", alt: "Hospital dashboard with today's patients, appointments, OPD queue, revenue and dues", caption: "Today's patients, queue, revenue and dues on one screen." },
    sections: [
      {
        title: "OPD: from the front desk to the doctor",
        text: ["Register the patient once. After that, the same record is used for every visit, prescription, test and bill."],
        list: ["Appointments and a calendar for each doctor", "Today's queue, with who is waiting, checked in or with the doctor", "Prescriptions and follow-ups", "A My Day screen for doctors"],
      },
      {
        title: "IPD: every bed on one board",
        text: ["Green is free, red is occupied, yellow is reserved and grey is out of service. The board shows the patient in each bed and the charge per day, ward by ward. Admit, transfer and discharge from the same menu, and the bed history stays with the admission."],
        shot: { name: "hospital-beds", alt: "Hospital bed board with general ward, ICU and maternity ward beds marked free, occupied or reserved", caption: "General ward, ICU, maternity and private rooms on one board." },
      },
      {
        title: "Lab, pharmacy and billing",
        text: ["The lab has its own worklist of orders and tests. The pharmacy counter can scan a medicine or find it by name or salt, take cash, card or UPI, and print the bill or send it on WhatsApp."],
        list: ["Medicine stock with batch and expiry", "Low stock and expiring stock lists", "Purchase bills and suppliers", "Drug register", "Outstanding dues, sales and GST reports"],
        shot: { name: "hospital-billing", alt: "Pharmacy billing counter with two medicines, a UPI QR code and the amount to pay", caption: "The pharmacy counter, with a UPI code for the exact amount." },
      },
      {
        title: "Our office is in Meerut",
        text: [
          "Vishray Technologies, 145 P Pocket, Pallavpuram Phase 2, Modipuram, Meerut, Uttar Pradesh.",
          "Call or WhatsApp +91 97609 10521 and tell us how many beds, doctors and counters you have. We will open the software on a free call and show the parts that match your hospital.",
        ],
        link: { label: "All contact details", href: "/contact" },
      },
    ],
    faqs: [
      { question: "How much does hospital management software cost per month?", answer: `Vishray Hospital is ${priceOf("hospital")}` },
      { question: "Is it only for large hospitals?", answer: "No. A clinic can use only appointments, patients and billing. A nursing home can add beds, lab and pharmacy." },
      { question: "How will my staff learn it?", answer: "There are video lessons inside the software, recorded on the real screens." },
      { question: "Can hospital income go into the accounts?", answer: "Yes, with the Accounts module. Daily revenue, TPA claims and doctor payouts can be posted to the ledgers." },
    ],
  },
  {
    slug: "piece-rate-wages",
    name: "Piece-rate wages",
    modules: ["factory", "hrms"],
    seo: {
      title: "Piece Rate Wages Software for Factories",
      heading: "Piece-rate wages software for factories",
      description: "Work out piece-rate and daily wages from the work already entered on the floor, less advances. See a worked example with pieces, rate and advance.",
    },
    lead: "Piece-rate wages are the good pieces a worker made, multiplied by the rate for that work, less any advance taken back. Vishray Factory does this sum from the work entries your supervisor has already made.",
    cover: { name: "factory-wages", alt: "Wage sheet list with number, date, workers and total wages", caption: "A closed wage sheet for four workers." },
    sections: [
      {
        title: "Example: a piece-rate worker with an advance",
        text: ["A worker stitches two designs in one week. Each design has its own rate. The worker took an advance earlier and ₹500 of it is to be taken back this week."],
        example: {
          title: "One week, stitching", isSum: true,
          rows: [
            ["Design A: 120 good pieces x ₹18", "₹2,160"],
            ["Design B: 60 good pieces x ₹22", "₹1,320"],
            ["Piece work", "₹3,480"],
            ["Less advance", "₹500"],
            ["To pay", "₹2,980"],
          ],
          note: "Rejected pieces are not counted. The rate is paid for each good piece.",
        },
      },
      {
        title: "Example: a worker paid by the day",
        text: ["The same wage sheet has workers with a daily wage. You write the number of days and any extra, such as overtime."],
        example: {
          title: "One week, daily wage", isSum: true,
          rows: [
            ["6 days x ₹550", "₹3,300"],
            ["Extra for overtime", "₹200"],
            ["Less advance", "₹300"],
            ["To pay", "₹3,200"],
          ],
        },
      },
      {
        title: "How it works in the software",
        text: ["The rates are set once and the wage sheet does the adding."],
        steps: [
          "Write a rate for each stage of each product.",
          "Each day, the supervisor enters the good pieces with the worker's name.",
          "At the end of the period, open a new wage sheet. The piece work is already there, and you can open the list of work behind each total.",
          "Add days for daily workers, extras, and the advance to take back.",
          "Close the wages. That period is locked, so the same work cannot be paid twice.",
          "Print the sheet for signatures.",
        ],
        shot: { name: "factory-stages", alt: "Product setup with a wage rate beside each stage of work", caption: "The rate for each stage is set on the product." },
      },
      {
        title: "Fewer arguments on payday",
        text: [
          "When a worker says the count is wrong, open their name and show the work entries behind the total. The sheet does not let you take back more advance than the worker has earned in that period.",
          "Pieces given to outside job workers are kept apart. They are paid against the job work receipt, not in the wage sheet.",
        ],
      },
    ],
    faqs: [
      { question: "How are piece-rate wages calculated when a worker has taken an advance?", answer: "Add up good pieces multiplied by the rate for each kind of work. Take off the part of the advance you are recovering this time. For example, ₹3,480 of piece work less a ₹500 advance is ₹2,980 to pay." },
      { question: "Can one worker have different rates?", answer: "Yes. The rate belongs to the product and the stage, so a worker who does two kinds of work is paid the right rate for each." },
      { question: "Can piece-rate wages go into the monthly salary?", answer: "Yes. If the worker is an employee on salary in the HRMS module, the wages are added to the salary." },
      { question: "What does it cost?", answer: `Wages are part of the Factory module, which is ${priceOf("factory")}` },
    ],
  },
  {
    slug: "garment",
    name: "Garment factories",
    modules: ["factory", "hrms", "accounts"],
    seo: {
      title: "Garment Factory ERP Software",
      heading: "Garment factory ERP software",
      description: "Size-wise work orders from cutting to packing, fabric stock by colour, GSM and width, job work challans, piece-rate wages and GST bills for garment units.",
    },
    lead: "Vishray Factory follows a garment order by size, from cutting and sewing to washing and packing. It also keeps the fabric stock, the job work challans and the tailors' wages.",
    cover: { name: "factory-workorder", alt: "Factory work order with the quantity of each size at every stage", caption: "The same work order screen, shown with a shoe factory's sample data. A garment unit sees its own sizes and stages." },
    sections: [
      {
        title: "Work orders by size",
        text: [
          "Choose garments at the start and the stages are filled in: Cutting, Sewing, Washing and Packing. Size sets such as S to XXL, 28 to 38, or 2-3Y to 8-9Y are ready too. Change any of them.",
          "Enter a customer order with the quantity of each size and make the work order from it. As work is entered, you see how many pieces of each size are cut, sewn, washed or still waiting.",
        ],
        shot: { name: "factory-dashboard", alt: "Factory dashboard with open work orders, late orders, low material and work with job workers", caption: "Open orders, late orders, low material and what is with job workers." },
      },
      {
        title: "Fabric, trims and washing chemicals",
        text: ["Each fabric can have a colour, GSM and width. Stock is kept in metres, kilos, rolls, cones, dozens or pieces. Write how much fabric and how many buttons one piece takes, and stock goes down when the work is entered."],
      },
      {
        title: "Printing, embroidery or sewing outside",
        text: ["Send cut pieces to a job worker with a printed challan that lists the sizes, the work to be done and the date they should be back. Part of the lot can come back first. The rest stays open against the same challan."],
        link: { label: "What a job work challan is", href: "/products/factory#job-work-challan" },
      },
      {
        title: "Rejects with a reason",
        text: ["When a piece is not good, the supervisor picks why: stain, hole or tear, open seam, shade difference, wrong size or shrinkage. Pieces that can be repaired are marked to be done again."],
      },
      {
        title: "Tailors' wages and the final bill",
        text: ["Rates are set for each stage of each style, so a shirt and a trouser can pay differently. The wage sheet adds up the pieces of each tailor. At dispatch, the GST bill is made from what was packed."],
        shot: { name: "factory-stages", alt: "List of work stages with a rate beside each one", caption: "Stages and rates on a product. A garment style has sewing and washing in place of lasting." },
        link: { label: "See a wage example", href: "/solutions/piece-rate-wages" },
      },
    ],
    faqs: [
      { question: "Can I see an order size by size?", answer: "Yes. The customer order, the work order, the job work challan and the dispatch all keep the quantity of each size." },
      { question: "Does it handle colours?", answer: "Yes. A style can have several colours, each with its own code and stock." },
      { question: "Can supervisors enter work from a phone?", answer: "Yes. If the internet stops, the entry waits on the phone and is sent when it is back. The page must stay open." },
      { question: "What does garment ERP software cost?", answer: `The Factory module is ${priceOf("factory")}` },
    ],
  },
  {
    slug: "furniture",
    name: "Furniture makers",
    modules: ["factory", "accounts", "hrms"],
    seo: {
      title: "Furniture Manufacturing Software in India",
      heading: "Furniture manufacturing software",
      description: "Track plywood, laminate and hardware stock, follow each order through cutting, assembly, polishing and packing, and bill with GST at dispatch.",
    },
    lead: "Vishray Factory keeps the wood, board and hardware stock of a furniture unit, shows which orders are in cutting, assembly, polishing or packing, and makes the GST bill when the goods leave.",
    cover: { name: "factory-stock", alt: "Factory material stock with quantity, reorder level, value and low stock marks", caption: "The stock screen, shown with a shoe factory's sample data. Yours lists ply, laminate and hardware." },
    sections: [
      {
        title: "Material in the units you buy it",
        text: ["Choose furniture at the start and the units are ready: sheet, square foot, cubic foot, running foot, kilo, litre and piece. Each board can have a thickness and a grade or finish."],
        list: ["Groups for wood, plywood and board, laminate and veneer, metal, hardware, polish and paint, foam and fabric", "Purchase orders and goods receipts, with good and rejected quantity", "A reorder level for each item, with low stock marked", "Stock counts, to correct the books after a physical check"],
      },
      {
        title: "Stages that match your workshop",
        text: ["You start with Cutting, Assembly, Polishing and Packing. If you also have edge banding, carving or upholstery, add those stages and put them in order. Each product can use only the stages it needs."],
        shot: { name: "factory-stages", alt: "Product setup where each work stage can be chosen, reordered and given a rate", caption: "Choose, order and price the stages on each product. The sample here is a shoe." },
      },
      {
        title: "What a product really costs",
        text: ["Write the material for one piece and the rate for each stage. The cost report uses the material, wages and job work that were entered to show the cost of one piece and the profit on each product."],
      },
      {
        title: "Dispatch and GST bill",
        text: ["Send a full order or only the pieces that are ready. Write the transporter and vehicle, then make the GST bill from the dispatch. If something comes back, enter the return and make a credit note against the same dispatch."],
        shot: { name: "factory-dispatch", alt: "Dispatch list with customer, order, cartons, quantity and bill number", caption: "Every dispatch shows its order and its bill." },
      },
    ],
    faqs: [
      { question: "Can I use sizes such as single, double, queen and king?", answer: "Yes. These are ready as a size set, and so are 2, 3 and 5 seater. You can also make a product with no sizes." },
      { question: "Can I give carving or upholstery to someone outside?", answer: "Yes. Send the pieces on a job work challan and receive them back against it. You can see what is still with each job worker." },
      { question: "Can the bills go to Tally?", answer: "Yes. Sales and purchase entries can be exported as files for Tally." },
      { question: "What does it cost?", answer: `The Factory module is ${priceOf("factory")}` },
    ],
  },
  {
    slug: "loan-agency-crm",
    name: "Loan agencies and DSAs",
    modules: ["crm", "hrms", "accounts"],
    seo: {
      title: "CRM Software for Loan Agencies and DSAs",
      heading: "CRM software for loan agencies and DSAs",
      description: "Keep every loan enquiry in one list, share leads between agents, call and WhatsApp from the same screen, and see who was not called. From ₹1,499 per month.",
    },
    lead: "Vishray CRM keeps all your loan enquiries in one list, gives each one to an agent, and shows which people have not been called yet. Calls, WhatsApp messages and follow-up tasks stay with the customer's record.",
    cover: { name: "crm-leads", alt: "CRM lead list with the source, status and agent of each enquiry", caption: "The lead list, shown with a builder's sample data. Yours shows loan enquiries." },
    sections: [
      {
        title: "Every enquiry in one list",
        text: ["Enquiries come from many places. In the CRM, they all reach the same list, with the source written beside each one."],
        list: [
          "Meta Ads, Google Ads and the form on your website",
          "An Excel or CSV file, checked for phone numbers you already have",
          "Walk-in and phone enquiries, added by hand",
          "City, date of birth, a second number and a description for each person. Write the loan type and amount in the description.",
        ],
      },
      {
        title: "Each lead goes to one agent",
        text: ["Set a rule once and new leads are shared out by it: in turn, to the agent with the fewest open leads, or by location. The manager sees the whole list and who is handling each lead."],
        shot: { name: "crm-dashboard", alt: "CRM dashboard with new leads, deals, open tasks and missed calls", caption: "New leads, open tasks and missed calls on the first screen." },
      },
      {
        title: "Call and WhatsApp from the same place",
        text: [
          "Click a number to call it, once your calling company's account is connected. Incoming, outgoing and missed calls are kept in one log with the agent and the length of the call.",
          "WhatsApp messages open beside the lead. If an agent leaves, the conversation stays with the company.",
        ],
        shot: { name: "crm-whatsapp", alt: "WhatsApp conversation with a customer inside the CRM", caption: "A customer's messages, read and answered inside the CRM." },
      },
      {
        title: "Follow-ups that are not forgotten",
        text: ["After each call, make the next task: a call, a meeting or an email, with a date and time. Open tasks and late tasks are on the first screen, so a customer who said \"call me after salary day\" is called on that day."],
      },
      {
        title: "What it does not do",
        text: [
          "This is a CRM for finding and following up customers. It does not calculate EMI, check credit scores, send files to a bank or manage a loan after it is given.",
          "The deal stages are Qualified, Site Visit, Quotation, Negotiation, Won and Lost. They were first made for property sales, so we will show you on the demo how they fit your work.",
        ],
        link: { label: "Need it changed for your process?", href: "/services/crm" },
      },
    ],
    faqs: [
      { question: "Can a small loan agency use it?", answer: "Yes. The Starter plan has lead management, click-to-call and WhatsApp for 5 users. Meta Ads leads and call recording are in the Professional plan." },
      { question: "Can I upload the list I keep in Excel?", answer: "Yes. Import it as an Excel or CSV file. The CRM checks for phone numbers that are already in your list." },
      { question: "Can agents outside my office use it?", answer: "Yes. You can add independent agents and channel partners, each with their own login, and choose what they can see." },
      { question: "What does it cost?", answer: `The CRM starts at ${priceOf("crm")}` },
    ],
  },
  {
    slug: "insurance-crm",
    name: "Insurance companies and agencies",
    modules: ["crm", "hrms", "accounts"],
    seo: {
      title: "Insurance CRM Software for Agencies",
      heading: "Insurance CRM software for companies and agencies",
      description: "A CRM for insurance sales teams: collect leads from ads and your website, share them between advisors, and follow up by call, WhatsApp and dated tasks.",
    },
    lead: "Vishray CRM helps an insurance sales team answer every enquiry. New leads are shared between advisors, each call and WhatsApp message is kept with the customer, and the manager can see what is still waiting.",
    cover: { name: "crm-calls", alt: "Call history with incoming, outgoing and missed calls and the agent for each", caption: "Every call in one log, with the agent and the length. The names are sample data." },
    sections: [
      {
        title: "From an ad to an advisor in one step",
        text: ["A person fills in the form on your website or your Meta ad. The lead comes into the CRM and a rule gives it to an advisor: in turn, to the one with the fewest open leads, or by location."],
        list: ["Source of every lead, so you know which ad works", "Status: not contacted, attempted, contacted, qualified", "Date of birth, city and a second number on the customer's record", "Notes for the type of cover and the family's needs"],
        shot: { name: "crm-leads", alt: "Lead list with source totals and the status of each lead", caption: "Totals for each source above the list. The sample data is from a builder." },
      },
      {
        title: "Talk to customers on WhatsApp",
        text: ["Save message templates, answer customers inside the CRM, and build simple message flows with buttons. The old messages stay with the customer, so they do not have to explain everything again to a new advisor."],
        shot: { name: "crm-whatsapp", alt: "WhatsApp messages between a customer and a sales team in the CRM", caption: "Customer messages stay with the company." },
      },
      {
        title: "Put a date on the next call",
        text: ["Make a call, meeting or email task for any customer, with a date and time. To talk to someone again before their policy ends, make the task for that week. It will be in the advisor's open tasks."],
      },
      {
        title: "See how each advisor is doing",
        text: ["The performance report shows the tasks of each person: how many they got, how many are done and how many are open. The call log shows who called whom. Missed calls have their own list, so someone can call back the same day."],
        shot: { name: "crm-dashboard", alt: "CRM dashboard with leads, deals won and lost, tasks and missed calls", caption: "The manager's first screen." },
      },
      {
        title: "What it does not do",
        text: [
          "It is a sales CRM, not a policy system. It does not issue policies, calculate premiums, handle claims or remind you of renewals by itself. You make the task for a renewal call.",
          "The deal stages are Qualified, Site Visit, Quotation, Negotiation, Won and Lost. They were first made for property sales, so we will show you on the demo how they fit your work.",
        ],
        link: { label: "Need it changed for your process?", href: "/services/crm" },
      },
    ],
    faqs: [
      { question: "Is it for companies or for agents?", answer: "Both. A small agency can start with 5 users. A larger company can take the Professional plan, which has unlimited users." },
      { question: "Can advisors work from a phone?", answer: "Yes. The CRM opens in a web browser on a phone or a computer." },
      { question: "Can I record calls?", answer: "Call recording is in the Professional plan. You also need an account with a calling company that is connected to the CRM." },
      { question: "What does it cost?", answer: `The CRM starts at ${priceOf("crm")}` },
    ],
  },
];

export const solutionHref = (solution: Solution) => `/solutions/${solution.slug}`;

export const solutionsFor = (moduleSlug: string) => solutions.filter((solution) => solution.modules[0] === moduleSlug);
