"use client";

import { useState, type ReactNode } from "react";
import DemoModal from "./DemoModal";

type DemoButtonProps = {
  children?: ReactNode;
  className?: string;
  /** Preselects the module in the form. */
  interest?: string;
};

export default function DemoButton({ children = "Book a free demo", className = "btn-primary", interest }: DemoButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setIsOpen(true)}>
        {children}
      </button>
      <DemoModal isOpen={isOpen} onClose={() => setIsOpen(false)} interest={interest} />
    </>
  );
}
