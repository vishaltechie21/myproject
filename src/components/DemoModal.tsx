"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import LeadForm from "./LeadForm";

type DemoModalProps = {
  isOpen: boolean;
  onClose: () => void;
  interest?: string;
};

export default function DemoModal({ isOpen, onClose, interest }: DemoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // The native dialog keeps focus inside, closes on Escape and returns focus afterwards.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="demo-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white text-left text-ink shadow-2xl backdrop:bg-night/70"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="demo-title" className="text-2xl font-semibold tracking-tight">Book a free demo</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 -mt-1 cursor-pointer rounded-lg p-2 text-muted hover:bg-paper hover:text-ink">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mb-6 mt-2 text-muted">Tell us who you are. We will show you the software on a call.</p>
        <LeadForm interest={interest} />
      </div>
    </dialog>
  );
}
