import { NextResponse } from "next/server";

// Placeholder handler. Wire this to your email provider (Resend, Nodemailer, Formspree...).
export async function POST(request) {
  const body = await request.json();
  if (!body?.name || !body?.email || !body?.message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  console.log("New inquiry:", body);
  return NextResponse.json({ ok: true });
}
