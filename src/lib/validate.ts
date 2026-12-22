import { isValidEmail, isValidIndianPhone } from "./util";

export interface EnquiryInput {
  name: string; phone: string; email: string; project: string; propertyType: string;
  budget: string; visitDate: string; message: string; consent: boolean;
  source?: string; pageUrl?: string; referrer?: string; utm?: Record<string, string>; website?: string;
}
export type Errors = Partial<Record<string, string>>;

export function validateEnquiry(v: Partial<EnquiryInput>): Errors {
  const e: Errors = {};
  if (!v.name || v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!v.phone || !isValidIndianPhone(v.phone)) e.phone = "Enter a valid 10-digit Indian mobile number.";
  if (!v.email || !isValidEmail(v.email)) e.email = "Enter a valid email address.";
  if (v.visitDate) {
    const d = new Date(v.visitDate); const t = new Date(); t.setHours(0, 0, 0, 0);
    if (isNaN(+d) || d < t) e.visitDate = "Choose a date from today onwards.";
  }
  if (v.message && v.message.length > 1500) e.message = "Message is too long (max 1500 characters).";
  if (!v.consent) e.consent = "Please consent to be contacted.";
  return e;
}

export function validateCareer(v: Record<string, string>): Errors {
  const e: Errors = {};
  if (!v.name || v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!v.phone || !isValidIndianPhone(v.phone)) e.phone = "Enter a valid 10-digit Indian mobile number.";
  if (!v.email || !isValidEmail(v.email)) e.email = "Enter a valid email address.";
  if (!v.position) e.position = "Select a position.";
  return e;
}

/** Forward to a configured webhook. Returns null when not configured. */
export async function forward(url: string | undefined, secret: string | undefined, body: BodyInit, json: boolean) {
  if (!url) return null;
  const headers: Record<string, string> = {};
  if (json) headers["Content-Type"] = "application/json";
  if (secret) headers["Authorization"] = `Bearer ${secret}`;
  const res = await fetch(url, { method: "POST", headers, body, signal: AbortSignal.timeout(10000) });
  return res.ok;
}
