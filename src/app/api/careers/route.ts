import { NextResponse } from "next/server";
import { validateCareer, forward } from "@/lib/validate";

const MAX = 5 * 1024 * 1024;
const OK_TYPES = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

export async function POST(req: Request) {
  let fd: FormData;
  try { fd = await req.formData(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }
  if (fd.get("website")) return NextResponse.json({ ok: true, delivered: false });

  const fields: Record<string, string> = {};
  fd.forEach((v, k) => { if (typeof v === "string") fields[k] = v; });
  const errors = validateCareer(fields);
  const file = fd.get("resume");
  if (!(file instanceof File) || file.size === 0) errors.resume = "Please attach your resume.";
  else if (file.size > MAX) errors.resume = "Resume must be under 5 MB.";
  else if (!OK_TYPES.includes(file.type)) errors.resume = "Upload a PDF or Word document.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  try {
    const result = await forward(process.env.CAREERS_WEBHOOK_URL, process.env.CAREERS_WEBHOOK_SECRET, fd, false);
    if (result === null) return NextResponse.json({ ok: false, notConfigured: true, error: "Application delivery is not configured yet." }, { status: 503 });
    if (!result) return NextResponse.json({ ok: false, error: "Delivery failed. Please try again." }, { status: 502 });
    return NextResponse.json({ ok: true, delivered: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Delivery failed. Please try again." }, { status: 502 });
  }
}
