"use client";

import { useState } from "react";

const input = "w-full border border-[#dedbea] rounded-xl px-4 py-3 text-[#222039] placeholder-[#77738c] bg-white text-sm focus:outline-none focus:border-[#7044c5]/60 focus:ring-1 focus:ring-[#7044c5]/30 transition-colors";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true); setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) { const d = await res.json(); setError(d.error ?? "Something went wrong."); return; }
      setSent(true);
    } catch { setError("Network error. Please try again."); }
    finally { setSubmitting(false); }
  }

  if (sent) {
    return (
      <div className="text-center py-10">
        <div className="mx-auto mb-3 inline-flex rounded-full bg-neutral-100 p-3 text-neutral-600" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>
        </div>
        <h3 className="text-xl font-bold text-[#222039] mb-2">Message Sent!</h3>
        <p className="text-[#57556d]">Thanks, {form.name.split(" ")[0]}! We&apos;ll get back to you within 1–4 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-xl font-bold text-[#222039] mb-2">Send Us a Message</h3>
      {error && <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">{error}</div>}
      <div>
        <label className="block text-sm font-medium text-[#57556d] mb-1.5">Full Name <span className="text-[#6941b7]">*</span></label>
        <input type="text" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Jane Smith" className={input} />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#57556d] mb-1.5">Email <span className="text-[#6941b7]">*</span></label>
        <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="jane@example.com" className={input} />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#57556d] mb-1.5">Phone (optional)</label>
        <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="(555) 000-0000" className={input} />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#57556d] mb-1.5">Message <span className="text-[#6941b7]">*</span></label>
        <textarea required rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Tell us about your event, ask a question, or just say hi!" className={input} />
      </div>
      <button type="submit" disabled={submitting} className="w-full py-3 rounded-full bg-[#7044c5] text-white font-bold text-sm hover:bg-[#5933a8] transition-colors disabled:opacity-50">
        {submitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
