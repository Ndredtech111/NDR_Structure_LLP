"use client";
import { useEffect, useState } from "react";
import { Loader2, MessageCircle } from "lucide-react";
import { Field, Status } from "./Field";
import { projects } from "@/data/projects";
import { whatsappLink } from "@/data/company";
import { validateEnquiry, type EnquiryInput } from "@/lib/validate";

const types = ["Apartment", "Villa", "Office", "Retail", "Plot / Land", "Not sure yet"];
const budgets = ["Under ₹1 Cr", "₹1 Cr – ₹3 Cr", "₹3 Cr – ₹5 Cr", "Above ₹5 Cr", "To be discussed"];

/** Builds the WhatsApp message from whatever the visitor has filled in so far. */
function enquiryMessage(v: { name: string; phone: string; email: string; project: string; propertyType: string; budget: string; visitDate: string; message: string }) {
  const lines: string[] = ["Hi NDR Structure LLP,", ""];
  lines.push(`${v.name.trim() ? `I am ${v.name.trim()}, ` : ""}I am looking for ${v.propertyType && v.propertyType !== "Not sure yet" ? `${/^[aeiou]/i.test(v.propertyType) ? "an" : "a"} ${v.propertyType.toLowerCase()}` : "a property"}${v.project ? ` at ${v.project}` : ""}${v.budget && v.budget !== "To be discussed" ? ` with a budget of ${v.budget}` : ""}.`);
  if (v.visitDate) { const [y, m, d] = v.visitDate.split("-"); lines.push(`I would like to visit the site on ${d}-${m}-${y}.`); }
  if (v.message.trim()) lines.push("", `Message: ${v.message.trim()}`);
  const contact = [v.phone.trim() && `Phone: ${v.phone.trim()}`, v.email.trim() && `Email: ${v.email.trim()}`].filter(Boolean) as string[];
  if (contact.length) lines.push("", ...contact);
  lines.push("", "Please get in touch. Thank you.");
  return lines.join("\n");
}

export default function EnquiryForm({ defaultProject = "", defaultType = "", dark = false, formName = "enquiry", title }: { defaultProject?: string; defaultType?: string; dark?: boolean; formName?: string; title?: string }) {
  const [v, setV] = useState({ name: "", phone: "", email: "", project: defaultProject, propertyType: defaultType, budget: "", visitDate: "", message: "", consent: false, website: "" });
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [busy, setBusy] = useState(false);
  const [state, setState] = useState<{ kind: "ok" | "err" | "unconfigured"; text: string; wa?: string } | null>(null);
  const [track, setTrack] = useState({ pageUrl: "", referrer: "", utm: {} as Record<string, string> });

  useEffect(() => {
    const p = new URLSearchParams(location.search); const utm: Record<string, string> = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach((k) => { const x = p.get(k); if (x) utm[k] = x; });
    setTrack({ pageUrl: location.href, referrer: document.referrer, utm });
  }, []);

  const set = (k: string, val: string | boolean) => { setV((s) => ({ ...s, [k]: val })); setErrors((e) => ({ ...e, [k]: undefined })); };
  const today = new Date().toISOString().slice(0, 10);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setState(null);
    const errs = validateEnquiry(v); setErrors(errs);
    if (Object.keys(errs).length) { document.getElementById(`${formName}-${Object.keys(errs)[0]}`)?.focus(); return; }
    setBusy(true);
    const wa = whatsappLink(enquiryMessage(v));
    if (process.env.NEXT_PUBLIC_STATIC === "1") { setState({ kind: "unconfigured", text: "This preview site cannot receive enquiries yet, so your details were NOT sent.", wa }); setBusy(false); return; }
    try {
      const payload: EnquiryInput = { ...v, source: formName, ...track };
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.ok) { setState({ kind: "ok", text: "Thank you — your enquiry has been submitted. Our team will get in touch shortly." }); setV((s) => ({ ...s, name: "", phone: "", email: "", message: "", visitDate: "", consent: false })); }
      else if (res.status === 422 && j.errors) setErrors(j.errors);
      else if (j.notConfigured) setState({ kind: "unconfigured", text: "Online enquiries are not switched on yet, so your details were NOT sent.", wa });
      else setState({ kind: "err", text: j.error ?? "Something went wrong. Please try again.", wa });
    } catch { setState({ kind: "err", text: "Network error. Please try again or reach us directly.", wa }); }
    finally { setBusy(false); }
  }

  const id = (k: string) => `${formName}-${k}`;
  const common = (k: keyof typeof v) => ({ id: id(k), className: "field", "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${id(k)}-err` : undefined });

  return (
    <form onSubmit={submit} noValidate className={`enq space-y-3.5 ${dark ? "on-dark text-white" : ""}`} aria-label={title ?? "Enquiry form"}>
      {title && <h3 className="text-2xl md:text-[1.7rem]">{title}</h3>}
      <div className="grid gap-x-4 gap-y-3.5 md:grid-cols-2">
        <Field id={id("name")} label="Full name *" error={errors.name}><input {...common("name")} autoComplete="name" placeholder="Your full name" value={v.name} onChange={(e) => set("name", e.target.value)} /></Field>
        <Field id={id("phone")} label="Phone number *" error={errors.phone}><input {...common("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98XXX XXXXX" value={v.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
        <Field id={id("email")} label="Email *" error={errors.email}><input {...common("email")} type="email" autoComplete="email" placeholder="Enter your email" value={v.email} onChange={(e) => set("email", e.target.value)} /></Field>
        <Field id={id("project")} label="Interested project" error={errors.project}>
          <select {...common("project")} value={v.project} onChange={(e) => set("project", e.target.value)} className="field [&>option]:text-ink">
            <option value="">General enquiry</option>
            {projects.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
          </select>
        </Field>
        <Field id={id("propertyType")} label="Property type">
          <select {...common("propertyType")} value={v.propertyType} onChange={(e) => set("propertyType", e.target.value)} className="field [&>option]:text-ink">
            <option value="">Select</option>{types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field id={id("budget")} label="Budget">
          <select {...common("budget")} value={v.budget} onChange={(e) => set("budget", e.target.value)} className="field [&>option]:text-ink">
            <option value="">Select</option>{budgets.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
      </div>
      <Field id={id("visitDate")} label="Preferred site visit date" error={errors.visitDate}><input {...common("visitDate")} type="date" min={today} value={v.visitDate} onChange={(e) => set("visitDate", e.target.value)} /></Field>
      <Field id={id("message")} label="Message" error={errors.message}><textarea {...common("message")} rows={2} placeholder="Tell us about your requirements, timeline or questions" value={v.message} onChange={(e) => set("message", e.target.value)} /></Field>
      {/* honeypot */}
      <div aria-hidden className="absolute -left-[9999px]"><label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set("website", e.target.value)} /></label></div>
      <div>
        <label className="flex items-start gap-3 text-sm opacity-80">
          <input id={id("consent")} type="checkbox" className="mt-1 accent-[var(--c-accent)]" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={errors.consent ? true : undefined} />
          <span>I agree to be contacted by NDR Structure LLP about my enquiry, as described in the privacy policy.</span>
        </label>
        {errors.consent && <p role="alert" className="mt-1 text-xs text-[#b3261e]">{errors.consent}</p>}
      </div>
      <Status state={state} />
      <div className="grid gap-5 px-2 py-1 sm:grid-cols-[1.4fr_1fr]">
        <button type="submit" disabled={busy} className="enq-submit">{busy && <Loader2 size={16} className="animate-spin" />}{busy ? "Sending…" : "Submit"}</button>
        <a href={whatsappLink(enquiryMessage(v))} target="_blank" rel="noopener noreferrer" className="enq-wa justify-center"><MessageCircle size={17} strokeWidth={1.6} />WhatsApp</a>
      </div>
    </form>
  );
}
