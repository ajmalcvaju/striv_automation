"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Phone, AlertCircle } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { enquiryCreateSchema } from "@/lib/validations/schemas";

interface EnquiryFormProps {
  defaultSolution?: string;
  productName?: string;
  sourcePage?: string;
}

const INDUSTRY_OPTIONS = [
  "Builder / Real Estate Developer",
  "Architect / Interior Designer",
  "Commercial / Retail Facility",
  "Hospitality / Hotel / Resort",
  "Industrial / Warehouse",
  "Fabricator / Contractor / Integrator",
  "Other B2B Requirement",
];

const SOLUTION_OPTIONS = [
  "Gate Automation (Sliding / Swing / Roller)",
  "Shutter Motors",
  "Curtain Motors",
  "Digital Door Locks",
  "Zipscreen Automation",
  "Multiple / Complete Project Supply",
];

export function EnquiryForm({
  defaultSolution = "",
  productName,
  sourcePage,
}: EnquiryFormProps) {
  const [form, setForm] = useState({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    industry: "",
    solution: defaultSolution,
    description: productName
      ? `Requesting B2B quotation & technical details for ${productName}.`
      : "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFieldErrors({});
    setFeedback("");

    const payload = {
      ...form,
      productName,
      sourcePage: sourcePage || (typeof window !== "undefined" ? window.location.pathname : "/"),
    };

    const parsed = enquiryCreateSchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      const flat = parsed.error.flatten().fieldErrors;
      for (const [k, v] of Object.entries(flat)) {
        if (v && v[0]) errs[k] = v[0];
      }
      setFieldErrors(errs);
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Could not submit right now. Please call us directly on +91 96333 43488."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you. Your B2B enquiry has been received by our team."
      );
      setForm({
        name: "",
        companyName: "",
        email: "",
        phone: "",
        industry: "",
        solution: defaultSolution,
        description: "",
      });
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting. Please try again or call +91 96333 43488."
      );
    }
  }

  return (
    <div className="rounded-3xl bg-[#0D1626] p-6 text-white shadow-[0_24px_60px_rgba(9,19,34,0.22)] ring-1 ring-white/10 sm:p-8">
      <div className="text-center sm:text-left">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
          B2B Project Desk
        </p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
          Request a B2B Quotation
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
          Share your project scope or product quantities. Our team in Calicut will
          respond with product options and B2B pricing.
        </p>
      </div>

      {status === "success" ? (
        <div className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-5 text-sm text-emerald-100">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <p className="font-semibold text-white">Enquiry Submitted</p>
              <p className="mt-1 text-emerald-100/90">{feedback}</p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 inline-flex text-xs font-semibold text-[#38BDF8] underline underline-offset-4 hover:text-white"
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-3.5" noValidate>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="enq-name" className="sr-only">
                Full name
              </label>
              <input
                id="enq-name"
                type="text"
                placeholder="Full name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#0088E0] focus:outline-none focus:ring-1 focus:ring-[#0088E0]"
                required
              />
              {fieldErrors.name && (
                <p className="mt-1 text-xs text-rose-400">{fieldErrors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="enq-company" className="sr-only">
                Company name
              </label>
              <input
                id="enq-company"
                type="text"
                placeholder="Company / Firm name *"
                value={form.companyName}
                onChange={(e) =>
                  setForm({ ...form, companyName: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#0088E0] focus:outline-none focus:ring-1 focus:ring-[#0088E0]"
                required
              />
              {fieldErrors.companyName && (
                <p className="mt-1 text-xs text-rose-400">
                  {fieldErrors.companyName}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="enq-email" className="sr-only">
                Business email
              </label>
              <input
                id="enq-email"
                type="email"
                placeholder="Business email *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#0088E0] focus:outline-none focus:ring-1 focus:ring-[#0088E0]"
                required
              />
              {fieldErrors.email && (
                <p className="mt-1 text-xs text-rose-400">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="enq-phone" className="sr-only">
                Phone number
              </label>
              <input
                id="enq-phone"
                type="tel"
                placeholder="+91 Phone number *"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#0088E0] focus:outline-none focus:ring-1 focus:ring-[#0088E0]"
                required
              />
              {fieldErrors.phone && (
                <p className="mt-1 text-xs text-rose-400">{fieldErrors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="enq-industry" className="sr-only">
                Industry
              </label>
              <select
                id="enq-industry"
                value={form.industry}
                onChange={(e) => setForm({ ...form, industry: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#152236] px-4 py-3 text-sm text-white focus:border-[#0088E0] focus:outline-none focus:ring-1 focus:ring-[#0088E0]"
                required
              >
                <option value="" disabled>
                  Select industry *
                </option>
                {INDUSTRY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {fieldErrors.industry && (
                <p className="mt-1 text-xs text-rose-400">
                  {fieldErrors.industry}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="enq-solution" className="sr-only">
                Solution required
              </label>
              <select
                id="enq-solution"
                value={form.solution}
                onChange={(e) => setForm({ ...form, solution: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#152236] px-4 py-3 text-sm text-white focus:border-[#0088E0] focus:outline-none focus:ring-1 focus:ring-[#0088E0]"
                required
              >
                <option value="" disabled>
                  Solution / Product *
                </option>
                {SOLUTION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {fieldErrors.solution && (
                <p className="mt-1 text-xs text-rose-400">
                  {fieldErrors.solution}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="enq-desc" className="sr-only">
              Project description
            </label>
            <textarea
              id="enq-desc"
              rows={3}
              placeholder="Project description, estimated quantities, location, or timeline *"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#0088E0] focus:outline-none focus:ring-1 focus:ring-[#0088E0]"
              required
            />
            {fieldErrors.description && (
              <p className="mt-1 text-xs text-rose-400">
                {fieldErrors.description}
              </p>
            )}
          </div>

          {status === "error" && (
            <div className="flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3.5 text-xs text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{feedback}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0088E0] px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#0073BE] disabled:opacity-60"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                "Request a Quote"
              )}
            </button>

            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-[#0A2240] transition-colors hover:bg-slate-100"
            >
              <Phone className="h-4 w-4" />
              Call now
            </a>
          </div>

          <p className="text-center text-[11px] text-slate-400">
            Direct B2B response from {SITE_CONFIG.locationShort} ·{" "}
            {SITE_CONFIG.phoneDisplay}
          </p>
        </form>
      )}
    </div>
  );
}
