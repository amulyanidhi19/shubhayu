import { NextResponse } from "next/server";
import { site } from "@/lib/content";

export const runtime = "nodejs";

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
};

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const company = (body.company ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Please fill in your name, email and message." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  // Until a verified domain is added, Resend allows sending from onboarding@resend.dev
  const from = process.env.CONTACT_FROM_EMAIL || "Advisory Site <onboarding@resend.dev>";

  // Not configured yet → tell the client to use the mailto fallback.
  if (!apiKey) {
    return NextResponse.json(
      {
        fallback: true,
        error: "Email delivery is not configured yet.",
      },
      { status: 501 }
    );
  }

  const html = `
    <div style="font-family:system-ui,sans-serif;line-height:1.6;color:#17100b">
      <h2 style="margin:0 0 12px">New advisory enquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      ${company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : ""}
      <p><strong>Message:</strong></p>
      <p style="white-space:pre-wrap;border-left:3px solid #cfa24e;padding-left:12px">${escapeHtml(
        message
      )}</p>
    </div>`;

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Advisory enquiry — ${name}${company ? ` (${company})` : ""}`,
      html,
    });
    if (error) {
      // Surface Resend's actual reason (invalid key, unverified domain,
      // test-mode recipient restriction, etc.) so failures are diagnosable.
      console.error("Resend error:", error);
      return NextResponse.json(
        {
          error: "Could not send. Try email directly.",
          detail: error.message ?? String(error),
          name: (error as { name?: string }).name,
          sentTo: to,
          sentFrom: from,
        },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true, id: data?.id });
  } catch (e) {
    console.error("Contact route exception:", e);
    return NextResponse.json(
      {
        error: "Could not send. Try email directly.",
        detail: e instanceof Error ? e.message : String(e),
      },
      { status: 502 }
    );
  }
}
