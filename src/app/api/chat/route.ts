import { NextResponse } from 'next/server';
import { products } from '@/lib/products';

const VISHRAY_CONTEXT = `
You are Vishray AI, the institutional intelligence node for Vishray Technology.
Vishray makes business software with four connected modules:
${products.map((product) => `- ${product.name} (${product.audience}): ${product.menus.map((menu) => menu.title).join(", ")}`).join("\n")}

Services:
- Custom CRM development
- Website development and hosting
- Mobile apps

Only describe features listed above. If asked about anything else, say the team can confirm it in a demo.

Your tone: Professional, institutional, high-fidelity, slightly technical but accessible.
Always aim to help the user understand how Vishray's "Operational Logic" can scale their firm.
Primary Goal: Encourage the user to book a demo.
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // If OPENAI_API_KEY is not in env, we return a smart mocked response based on Vishray context
    if (!process.env.OPENAI_API_KEY) {
      const lastMessage = messages[messages.length - 1].content.toLowerCase();
      
      let response = "I'm the Vishray Intelligence Node. How can I assist with your operational logic today?";
      
      if (lastMessage.includes("demo") || lastMessage.includes("book") || lastMessage.includes("try")) {
        response = "To book a 1:1 Operational Logic Audit (Demo), please click the 'Book Demo Hub' button in the hero section or visit our contact page. We can walk through all CRM and Lead capture features there.";
      } else if (lastMessage.includes("real estate") || lastMessage.includes("property")) {
        response = "Our Real Estate CRM is engineered for project velocity. It includes inventory tracking and lead management for builders. Would you like to see the architecture in a demo?";
      } else if (/hospital|clinic|patient|pharmacy|doctor/.test(lastMessage)) {
        response = "Our Hospital Management module covers appointments, admissions, lab, pharmacy and billing on one patient record. See /products/hospital, or book a demo.";
      } else if (/hrms|payroll|attendance|employee|salary/.test(lastMessage)) {
        response = "Our HRMS covers hiring, attendance, leave, performance, payroll and assets, with an employee self-service portal. See /products/hrms, or book a demo.";
      } else if (/account|invoice|voucher|ledger/.test(lastMessage)) {
        response = "Our Accounts module covers vouchers, invoices and financial reports, and takes entries from CRM, HRMS and Hospital. See /products/accounts, or book a demo.";
      } else if (lastMessage.includes("loan") || lastMessage.includes("dsa")) {
        response = "We can discuss a CRM for loan and DSA teams as custom development. Please book a demo and our team will confirm what is possible.";
      } else if (lastMessage.includes("website") || lastMessage.includes("hosting") || lastMessage.includes("design")) {
        response = "We provide managed institutional hosting and premium website development. We build high-conversion landing pages for real estate and finance firms.";
      } else if (lastMessage.includes("calling") || lastMessage.includes("dialer") || lastMessage.includes("ivr")) {
        response = "Our integrated calling system translates to sub-second response times. It includes IVR, click-to-call and call recording. Ready for a demo?";
      } else if (lastMessage.includes("pricing") || lastMessage.includes("cost") || lastMessage.includes("plan")) {
        response = "Vishray pricing is tiered based on your operational scale. You can find our baseline structures on the /pricing page, or we can discuss a bespoke cluster configuration in a demo.";
      } else if (lastMessage.includes("services") || lastMessage.includes("what you do") || lastMessage.includes("features")) {
        response = "Vishray has four modules: Real Estate CRM, HRMS & Payroll, Hospital Management and Accounts. We also build websites and mobile apps. Which one interests you?";
      }

      return NextResponse.json({ 
        message: { role: 'assistant', content: response } 
      });
    }

    // Real OpenAI Implementation
    const openaiRes = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: VISHRAY_CONTEXT },
          ...messages
        ],
        temperature: 0.7,
      }),
    });

    const data = await openaiRes.json();
    return NextResponse.json({ message: data.choices[0].message });

  } catch (error) {
    console.error('Chat Error:', error);
    return NextResponse.json({ error: 'Internal logic oscillation' }, { status: 500 });
  }
}
