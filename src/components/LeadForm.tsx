'use client';

import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { enquiryApp, enquiryUrl } from '@/lib/contact';
import { siteConfig } from '@/lib/site';

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    businessType: 'Real Estate',
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = enquiryUrl(
      `Hi Vishray, I would like a demo.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nBusiness: ${formData.businessType}`
    );
    setIsSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Name</label>
        <input
          required
          type="text"
          placeholder="Enter full name"
          className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:border-success transition-all font-bold placeholder:text-slate-300"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
        <input
          required
          type="tel"
          placeholder="91-XXXXX-XXXXX"
          className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:border-success transition-all font-bold placeholder:text-slate-300"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Business Type</label>
        <select
          className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:border-success transition-all font-bold text-slate-500 appearance-none bg-no-repeat bg-[right_1.5rem_center]"
          value={formData.businessType}
          onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
        >
          <option>Real Estate</option>
          <option>Hospital / Clinic</option>
          <option>HR &amp; Payroll</option>
          <option>Accounts</option>
          <option>Website / Mobile App</option>
          <option>Other</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-success text-white py-5 rounded-2xl font-black text-lg uppercase tracking-widest shadow-xl shadow-success/20 active:scale-95 transition-all flex items-center justify-center gap-3"
      >
        <Send className="w-5 h-5" />
        बुक करें फ्री डेमो
      </button>

      <p role="status" className="text-center text-sm font-medium text-slate-600">
        {isSent ? (
          <>
            Press send in your {enquiryApp} app to finish. If it did not open, write to{' '}
            <a href={`mailto:${siteConfig.contact.email}`} className="font-bold text-success underline">{siteConfig.contact.email}</a>.
          </>
        ) : (
          <>This opens your {enquiryApp} app with your details filled in.</>
        )}
      </p>
    </form>
  );
};

export default LeadForm;
