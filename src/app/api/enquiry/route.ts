import { NextResponse } from "next/server";
import { validateEnquiry, forward, type EnquiryInput } from "@/lib/validate";

export async function POST(req: Request) {
  let data: Partial<EnquiryInput>;
  try { data = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }

  if (data.website) return NextResponse.json({ ok: true, delivered: false }); // honeypot: silently drop bots

  const errors = validateEnquiry(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const lead = { ...data, website: undefined, receivedAt: new Date().toISOString(), userAgent: req.headers.get("user-agent") };
  try {
    const result = await forward(process.env.ENQUIRY_WEBHOOK_URL, process.env.ENQUIRY_WEBHOOK_SECRET, JSON.stringify(lead), true);
    if (result === null)
      return NextResponse.json({ ok: false, notConfigured: true, error: "Enquiry delivery is not configured yet." }, { status: 503 });
    if (!result) return NextResponse.json({ ok: false, error: "Delivery failed. Please try again." }, { status: 502 });
    return NextResponse.json({ ok: true, delivered: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Delivery failed. Please try again." }, { status: 502 });
  }
}
