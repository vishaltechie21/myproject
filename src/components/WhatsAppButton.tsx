'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { enquiryUrl } from '@/lib/contact';
import { siteConfig } from '@/lib/site';

const WhatsAppButton = () => {
  // Hidden until a real number is set in siteConfig.
  if (!siteConfig.contact.whatsapp) return null;

  return (
    <a
      href={enquiryUrl("Hi Vishray, I'm interested in your software. Can we discuss?")}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 left-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 flex items-center justify-center group"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-bold text-sm whitespace-nowrap">
        Chat with us
      </span>
    </a>
  );
};

export default WhatsAppButton;
