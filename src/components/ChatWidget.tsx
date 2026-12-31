"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, MessageSquare, Send, X } from "lucide-react";
import { getChatReply, type ChatReply } from "@/lib/chatReplies";

type Message = ChatReply & { role: "user" | "assistant" };

const greeting: Message = {
  role: "assistant",
  content: "Hello. Ask about any module: CRM, HRMS, Hospital, Factory or Accounts.",
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  const handleSend = (event: FormEvent) => {
    event.preventDefault();
    const question = input.trim();
    if (!question) return;
    setMessages((previous) => [...previous, { role: "user", content: question }, { role: "assistant", ...getChatReply(question) }]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {isOpen && (
        <section aria-label="Quick answers" className="absolute bottom-16 right-0 flex h-[28rem] max-h-[70vh] w-[22rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-xl border border-line bg-white shadow-2xl">
          <h2 className="bg-night px-5 py-4 font-medium text-white">Quick answers</h2>
          <div ref={listRef} role="log" className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div key={index} className={`w-fit max-w-[88%] rounded-lg px-4 py-3 text-[0.95rem] leading-relaxed ${message.role === "user" ? "ml-auto bg-brand text-white" : "bg-paper"}`}>
                {message.content}
                {message.link && (
                  <Link href={message.link.href} onClick={() => setIsOpen(false)} className="link mt-2 flex">
                    {message.link.label} <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                )}
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="flex gap-2 border-t border-line p-3">
            <input value={input} onChange={(event) => setInput(event.target.value)} aria-label="Your question" placeholder="Type a question" className="field !px-3 !py-2" />
            <button type="submit" aria-label="Send" className="btn-primary !px-3 !py-2">
              <Send className="h-5 w-5" />
            </button>
          </form>
        </section>
      )}
      <button
        type="button"
        aria-label={isOpen ? "Close quick answers" : "Open quick answers"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-night text-white shadow-lg transition-colors hover:bg-brand-dark"
      >
        {isOpen ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
      </button>
    </div>
  );
}
