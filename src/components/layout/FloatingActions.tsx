"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Bot, Send, X } from "lucide-react";
import { answer, suggestions, type Reply } from "@/lib/chatbot";
import { company } from "@/data/company";

type Msg = { from: "bot" | "me"; reply: Reply };

const hello: Msg = { from: "bot", reply: { text: `Hi! I'm the ${company.shortName} assistant. Ask about our projects, unit sizes, services, locations or how to reach us.` } };

export default function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([hello]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, typing, open]);
  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const ask = (q: string) => {
    const t = q.trim();
    if (!t || typing) return;
    setMsgs((m) => [...m, { from: "me", reply: { text: t } }]);
    setText("");
    setTyping(true);
    setTimeout(() => { setMsgs((m) => [...m, { from: "bot", reply: answer(t) }]); setTyping(false); }, 450);
  };
  const submit = (e: FormEvent) => { e.preventDefault(); ask(text); };

  return (
    <>
      {open && (
        <section role="dialog" aria-label="Chat assistant"
          style={{ position: "fixed", right: "1rem", bottom: "5.5rem", zIndex: 50, width: "min(23rem, calc(100vw - 2rem))", height: "min(32rem, calc(100vh - 7.5rem))" }}
          className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171818] text-white shadow-2xl">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
            <div><p className="font-semibold">{company.shortName} assistant</p><p className="text-xs text-white/60">Answers from this website</p></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="grid h-8 w-8 place-items-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"><X size={18} /></button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "me" ? "flex justify-end" : "flex justify-start"}>
                <div className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed ${m.from === "me" ? "bg-[#FF5A1F] text-[#171818]" : "bg-white/10 text-white"}`}>
                  {m.reply.text}
                  {m.reply.links && (
                    <span className="mt-2.5 flex flex-wrap gap-2">
                      {m.reply.links.map((l) => l.external
                        ? <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#FF5A1F]/70 px-3 py-1 text-xs text-[#FF8A5C] transition hover:bg-[#FF5A1F] hover:text-[#171818]">{l.label}</a>
                        : <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className="rounded-full border border-[#FF5A1F]/70 px-3 py-1 text-xs text-[#FF8A5C] transition hover:bg-[#FF5A1F] hover:text-[#171818]">{l.label}</Link>)}
                    </span>
                  )}
                </div>
              </div>
            ))}
            {typing && <div className="flex justify-start"><div className="rounded-2xl bg-white/10 px-3.5 py-2.5 text-white/60">Typing…</div></div>}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map((s) => <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-white/80 transition hover:border-[#FF5A1F] hover:text-[#FF8A5C]">{s}</button>)}
              </div>
            )}
            <div ref={end} />
          </div>
          <form onSubmit={submit} className="flex items-center gap-2 border-t border-white/10 p-3">
            <input ref={input} style={{ outline: "none", fontSize: "16px" }} value={text} onChange={(e) => setText(e.target.value)} maxLength={300} placeholder="Ask about projects, sizes, contact…" aria-label="Your question"
              className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#FF5A1F] focus-visible:outline-none" />
            <button type="submit" aria-label="Send" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FF5A1F] text-[#171818] transition hover:scale-105"><Send size={17} /></button>
          </form>
        </section>
      )}
      <button type="button" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close chat" : "Open chat assistant"} aria-expanded={open}
        className="fixed bottom-5 right-5 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-ink p-3.5 text-white shadow-xl ring-2 ring-gold transition hover:scale-110">
        {open ? <X size={24} /> : <Bot size={28} strokeWidth={1.6} />}
      </button>
    </>
  );
}
