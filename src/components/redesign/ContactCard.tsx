"use client";

import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ROLES = ["Physician", "Practice Administrator", "Health System Leader", "Billing / Revenue Cycle", "Other"];

const field =
  "min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-[15px] outline-none transition-colors focus:border-[var(--blue)] placeholder:text-[var(--muted)]";
const fieldStyle = { borderColor: "var(--line-strong)", background: "var(--surface)", color: "var(--text)" };
const label = "text-[12px] font-semibold uppercase tracking-[0.06em]";

/** The contact form card, shared by the homepage and the For You page. */
export default function ContactCard({
  title,
  subtitle,
  idPrefix,
}: {
  title: string;
  subtitle: string;
  idPrefix: string;
}) {
  const [form, setForm] = useState({ name: "", email: "", role: "", message: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Same endpoint and payload as the previous homepage contact form.
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("https://formsubmit.co/ajax/sales@NoteDoctor.AI", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _subject: "New Contact Form Submission from Note Doctor" }),
      });
      const data = await res.json();
      if (data.success === "true" || data.success === true) {
        toast.success("Thanks — we'll reply within one business day.");
        setForm({ name: "", email: "", role: "", message: "" });
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div
        className="rounded-[20px] border border-[var(--border)] p-8 focus-within:border-[var(--blue-border)] focus-within:shadow-[0_0_0_4px_var(--blue-dim)] motion-safe:transition-[border-color,box-shadow] motion-safe:duration-300"
        style={{ background: "var(--bg-card)" }}
      >
        <h3 className="text-[20px] font-bold tracking-[-0.01em]">{title}</h3>
        <p className="mt-1.5 text-[14px] leading-[1.55]" style={{ color: "var(--muted)" }}>
          {subtitle}
        </p>

        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${idPrefix}-name`} className={label} style={{ color: "var(--muted)" }}>Name</label>
            <input id={`${idPrefix}-name`} name="name" autoComplete="name" required placeholder="Jane Smith" value={form.name} onChange={onChange} className={field} style={fieldStyle} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${idPrefix}-email`} className={label} style={{ color: "var(--muted)" }}>Work email</label>
            <input id={`${idPrefix}-email`} name="email" type="email" autoComplete="email" required placeholder="jane@clinic.com" value={form.email} onChange={onChange} className={field} style={fieldStyle} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${idPrefix}-role`} className={label} style={{ color: "var(--muted)" }}>I am a…</label>
            <select id={`${idPrefix}-role`} name="role" value={form.role} onChange={onChange} className={field} style={fieldStyle}>
              <option value="">Select role</option>
              {ROLES.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${idPrefix}-message`} className={label} style={{ color: "var(--muted)" }}>Message</label>
            <textarea id={`${idPrefix}-message`} name="message" rows={3} placeholder="What are you trying to solve?" value={form.message} onChange={onChange} className={`${field} resize-none`} style={fieldStyle} />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="mt-1 min-h-[48px] w-full cursor-pointer rounded-[9px] border-none text-[15px] font-semibold transition-transform motion-safe:hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-50"
            style={{ background: "var(--text)", color: "var(--bg)" }}
          >
            {sending ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
      <ToastContainer style={{ zIndex: 9999, top: "200px" }} />
    </>
  );
}
