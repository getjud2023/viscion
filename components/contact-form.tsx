"use client";

import { FormEvent, useState } from "react";

const fields = [
  { name: "fullName", label: "Full Name", type: "text" },
  { name: "company", label: "Company", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone", type: "tel" },
] as const;

export function ContactForm() {
  const [status, setStatus] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");
    const form = new FormData(event.currentTarget);
    const payload = {
      fullName: String(form.get("fullName") ?? ""),
      company: String(form.get("company") ?? ""),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      serviceNeeded: String(form.get("serviceNeeded") ?? ""),
      budgetRange: String(form.get("budgetRange") ?? ""),
      projectDetails: String(form.get("projectDetails") ?? ""),
      companyWebsite: String(form.get("companyWebsite") ?? ""),
    };

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok: boolean; message?: string };

      if (response.ok && result.ok) {
        event.currentTarget.reset();
        setStatus("Inquiry sent successfully. We will get back to you soon.");
      } else {
        setStatus(result.message ?? "Unable to send inquiry at the moment.");
      }
    } catch {
      setStatus("Connection error while sending inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft sm:grid-cols-2 sm:p-8 dark:border-slate-800 dark:bg-slate-950">
      <label className="hidden" aria-hidden>
        Company Website
        <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </label>
      {fields.map((field) => (
        <label key={field.name} className="type-ui grid gap-2 font-medium text-slate-700 dark:text-slate-200">
          {field.label}
          <input name={field.name} type={field.type} required className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-950 outline-none transition focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900" />
        </label>
      ))}
      <label className="type-ui grid gap-2 font-medium text-slate-700 dark:text-slate-200">
        Service Needed
        <select name="serviceNeeded" required className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-950 outline-none transition focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900">
          <option value="">Select a service</option>
          <option>Mobile App Development</option>
          <option>Web App Development</option>
          <option>UI/UX Design</option>
          <option>Website Development</option>
          <option>Custom Software Solutions</option>
        </select>
      </label>
      <label className="type-ui grid gap-2 font-medium text-slate-700 dark:text-slate-200">
        Budget Range
        <select name="budgetRange" required className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-slate-950 outline-none transition focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900">
          <option value="">Select budget range</option>
          <option>Below PHP 150,000</option>
          <option>PHP 150,000 to 500,000</option>
          <option>PHP 500,000 to 1,500,000</option>
          <option>PHP 1,500,000 and above</option>
        </select>
      </label>
      <label className="type-ui grid gap-2 font-medium text-slate-700 sm:col-span-2 dark:text-slate-200">
        Project Details
        <textarea name="projectDetails" rows={6} required className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:bg-slate-900" placeholder="Tell us about your goals, users, timeline, and what you need built." />
      </label>
      <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="type-button inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {submitting ? "Sending..." : "Send Inquiry"}
        </button>
        {status ? <p className="type-caption text-slate-500 dark:text-slate-400">{status}</p> : <p className="type-caption text-slate-500 dark:text-slate-400">Your message is sent securely to Viscion via server-side form handling.</p>}
      </div>
    </form>
  );
}
