import { enquiryUrl } from "@/lib/contact";
import { siteConfig } from "@/lib/site";

export default function WhatsAppButton() {
  // Hidden until a real number is set in siteConfig.
  if (!siteConfig.contact.whatsapp) return null;

  return (
    <a
      href={enquiryUrl("Hi Vishray, I'm interested in your software. Can we discuss?")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#1fae57] text-white shadow-lg transition-colors hover:bg-[#178a45]"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.18-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.13c-1.5 0-2.96-.4-4.24-1.16l-.3-.18-3.08.9.86-3-.2-.31a8.2 8.2 0 1 1 6.96 3.75Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.53.06a6.72 6.72 0 0 1-3.36-2.94c-.25-.43.25-.4.72-1.35.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.74 2.65 4.21 3.72 1.57.67 2.18.73 2.96.62.48-.07 1.46-.6 1.67-1.18.2-.57.2-1.07.14-1.17-.06-.11-.22-.17-.47-.29Z" />
      </svg>
    </a>
  );
}
