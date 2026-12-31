"use client";

import { useId, useState, type FormEvent } from "react";
import { enquiryApp, enquiryUrl } from "@/lib/contact";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/site";

const interests = [...products.map((product) => product.name), "More than one module", "Website or mobile app"];

export default function LeadForm({ interest = interests[0] }: { interest?: string }) {
  const id = useId();
  const [formData, setFormData] = useState({ name: "", phone: "", interest });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    window.location.href = enquiryUrl(
      `Hi Vishray, I would like a demo.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nInterested in: ${formData.interest}`
    );
    setIsSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-medium">Your name</label>
        <input id={`${id}-name`} required autoComplete="name" className="field" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className="mb-1.5 block text-sm font-medium">Phone number</label>
        <input id={`${id}-phone`} required type="tel" autoComplete="tel" className="field" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
      </div>
      <div>
        <label htmlFor={`${id}-interest`} className="mb-1.5 block text-sm font-medium">What do you need?</label>
        <select id={`${id}-interest`} className="field" value={formData.interest} onChange={(e) => setFormData({ ...formData, interest: e.target.value })}>
          {interests.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn-primary w-full">Send on {enquiryApp}</button>
      <p role="status" className="text-sm text-muted">
        {isSent ? (
          <>
            Press send in {enquiryApp} to finish. If it did not open, write to{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="font-medium text-brand underline">{siteConfig.contact.email}</a>.
          </>
        ) : (
          <>This opens {enquiryApp} with your details filled in.</>
        )}
      </p>
    </form>
  );
}
