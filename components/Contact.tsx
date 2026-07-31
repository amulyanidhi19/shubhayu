"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { contact, site } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

type Status = "idle" | "sending" | "success" | "error" | "fallback";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const mailtoHref = () => {
    const subject = encodeURIComponent(
      `Advisory enquiry — ${form.name || "New enquiry"}${
        form.company ? " (" + form.company + ")" : ""
      }`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}\n${form.company}`
    );
    return `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", company: "", message: "" });
      } else if (res.status === 501 || data?.fallback) {
        // Email not configured yet → open mail client with the message prefilled.
        setStatus("fallback");
        window.location.href = mailtoHref();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/5 py-24 sm:py-32"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,75,0.12),transparent_60%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-content px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          {/* Left — invitation */}
          <div>
            <SectionHeading eyebrow={contact.eyebrow} title={contact.title} />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-slateish sm:text-base">
                {contact.sub}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 space-y-4">
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-4 text-cream transition-colors hover:text-gold-light"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-gold-light transition-colors group-hover:border-gold/40">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-widest text-slateish/70">
                      Email
                    </span>
                    <span className="text-sm">{site.email}</span>
                  </span>
                </a>

                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 text-cream transition-colors hover:text-gold-light"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-gold-light transition-colors group-hover:border-gold/40">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.4 4.78 5.5V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V21h-4z" />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-widest text-slateish/70">
                      LinkedIn
                    </span>
                    <span className="text-sm">Connect professionally</span>
                  </span>
                </a>

                <div className="flex items-center gap-4 text-cream">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-gold-light">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" strokeLinejoin="round" />
                      <circle cx="12" cy="10" r="2.4" />
                    </svg>
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-widest text-slateish/70">
                      Based in
                    </span>
                    <span className="text-sm">{site.location}</span>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right — form */}
          <Reveal delay={0.15}>
            <form
              onSubmit={onSubmit}
              className="card-surface rounded-3xl p-7 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Name" htmlFor="name">
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={update("name")}
                    className={inputCls}
                    placeholder="Your name"
                  />
                </Field>
                <Field label="Email" htmlFor="email">
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={update("email")}
                    className={inputCls}
                    placeholder="you@company.com"
                  />
                </Field>
              </div>

              <Field label="Company" htmlFor="company" className="mt-5">
                <input
                  id="company"
                  value={form.company}
                  onChange={update("company")}
                  className={inputCls}
                  placeholder="Organization (optional)"
                />
              </Field>

              <Field label="What are you building?" htmlFor="message" className="mt-5">
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  className={`${inputCls} resize-none`}
                  placeholder="A few lines on your context and what you're looking for…"
                />
              </Field>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-ink transition-all duration-300 hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/40 border-t-ink" />
                    Sending…
                  </>
                ) : (
                  <>
                    Start the conversation
                    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </>
                )}
              </button>

              {status === "success" && (
                <StatusNote tone="ok">
                  Thank you — your message is on its way. I’ll be in touch shortly.
                </StatusNote>
              )}
              {status === "fallback" && (
                <StatusNote tone="ok">
                  Opening your email app with the message ready to send. If it
                  didn’t,{" "}
                  <a className="underline" href={mailtoHref()}>
                    click here
                  </a>
                  .
                </StatusNote>
              )}
              {status === "error" && (
                <StatusNote tone="err">
                  Something went wrong. Please email{" "}
                  <a className="underline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>{" "}
                  directly.
                </StatusNote>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-white/10 bg-ink/50 px-4 py-3 text-sm text-cream placeholder:text-slateish/50 outline-none transition-colors duration-300 focus:border-gold/50 focus:bg-ink/70";

function Field({
  label,
  htmlFor,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-slateish/80"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function StatusNote({
  tone,
  children,
}: {
  tone: "ok" | "err";
  children: React.ReactNode;
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mt-4 rounded-xl border px-4 py-3 text-[13px] ${
        tone === "ok"
          ? "border-gold/30 bg-gold/5 text-gold-light"
          : "border-red-400/30 bg-red-400/5 text-red-300"
      }`}
    >
      {children}
    </motion.p>
  );
}
