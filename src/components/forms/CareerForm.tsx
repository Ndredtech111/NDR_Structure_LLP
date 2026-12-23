"use client";
import { useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { Field, Status } from "./Field";
import { openings, showOpenings } from "@/data/careers";
import { validateCareer } from "@/lib/validate";

export default function CareerForm({ defaultPosition = "" }: { defaultPosition?: string }) {
  const [v, setV] = useState({ name: "", phone: "", email: "", position: defaultPosition || (showOpenings ? "" : "General application"), message: "", website: "" });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [busy, setBusy] = useState(false);
  const [state, setState] = useState<{ kind: "ok" | "err" | "unconfigured"; text: string } | null>(null);
  const set = (k: string, val: string) => { setV((s) => ({ ...s, [k]: val })); setErrors((e) => ({ ...e, [k]: undefined })); };

  function pick(f: File | null) {
    setFile(f);
    if (!f) return;
    const okType = /\.(pdf|docx?)$/i.test(f.name);
    setErrors((e) => ({ ...e, resume: !okType ? "Upload a PDF or Word document." : f.size > 5 * 1024 * 1024 ? "Resume must be under 5 MB." : undefined }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setState(null);
    const errs: Record<string, string | undefined> = { ...validateCareer(v) };
    if (!file) errs.resume = "Please attach your resume."; else errs.resume = errors.resume;
    if (!errs.resume) delete errs.resume;
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    const fd = new FormData(); Object.entries(v).forEach(([k, x]) => fd.append(k, x)); fd.append("resume", file!);
    if (process.env.NEXT_PUBLIC_STATIC === "1") { setState({ kind: "unconfigured", text: "This preview site cannot receive applications yet, so your details were NOT sent. Please email us your resume directly." }); return; }
    try {
      const res = await fetch("/api/careers", { method: "POST", body: fd });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.ok) { setState({ kind: "ok", text: "Thank you — your application has been submitted." }); setFile(null); setV((s) => ({ ...s, name: "", phone: "", email: "", message: "" })); }
      else if (res.status === 422 && j.errors) setErrors(j.errors);
      else if (j.notConfigured) setState({ kind: "unconfigured", text: "Online applications are not switched on yet, so your details were NOT sent. Please email us your resume directly." });
      else setState({ kind: "err", text: j.error ?? "Something went wrong." });
    } catch { setState({ kind: "err", text: "Network error. Please try again." }); }
    finally { setBusy(false); }
  }
  const c = (k: string) => ({ id: `c-${k}`, className: "field", "aria-invalid": errors[k] ? true : undefined });
  return (
    <form onSubmit={submit} noValidate className="space-y-6" aria-label="Job application">
      <div className="grid gap-6 md:grid-cols-2">
        <Field id="c-name" label="Full name *" error={errors.name}><input {...c("name")} autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} /></Field>
        <Field id="c-phone" label="Phone number *" error={errors.phone}><input {...c("phone")} type="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
        <Field id="c-email" label="Email *" error={errors.email}><input {...c("email")} type="email" value={v.email} onChange={(e) => set("email", e.target.value)} /></Field>
        <Field id="c-position" label="Position *" error={errors.position}>
          <select {...c("position")} value={v.position} onChange={(e) => set("position", e.target.value)}>
            <option value="">Select</option>{showOpenings && openings.map((o) => <option key={o.id}>{o.title}</option>)}<option>General application</option>
          </select>
        </Field>
      </div>
      <Field id="c-message" label="Cover note"><textarea {...c("message")} rows={3} value={v.message} onChange={(e) => set("message", e.target.value)} /></Field>
      <Field id="c-resume" label="Resume (PDF or Word, max 5 MB) *" error={errors.resume}>
        <label className="mt-2 flex cursor-pointer items-center gap-3 border border-dashed border-gold p-5 text-sm hover:bg-gold/5">
          <Upload size={18} className="text-gold-dark" />{file ? file.name : "Choose a file"}
          <input id="c-resume" type="file" accept=".pdf,.doc,.docx" className="sr-only" onChange={(e) => pick(e.target.files?.[0] ?? null)} />
        </label>
      </Field>
      <div aria-hidden className="absolute -left-[9999px]"><input tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set("website", e.target.value)} /></div>
      <Status state={state} />
      <button type="submit" disabled={busy} className="btn btn-dark disabled:opacity-60">{busy && <Loader2 size={16} className="animate-spin" />}{busy ? "Submitting…" : "Submit Application"}</button>
    </form>
  );
}
