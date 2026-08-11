"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sponsorInquirySchema, type SponsorInquiryInput } from "@/lib/validation/sponsor";
import { submitSponsorInquiry } from "@/app/sponsor/actions";

const inputClass =
  "w-full border border-static-grey/40 bg-transparent px-3 py-2 text-signal-white placeholder:text-static-grey/60 focus:border-signal-green";
const labelClass = "mb-1 block font-[var(--font-data)] text-xs text-static-grey";
const errorClass = "mt-1 text-xs text-corruption-violet";

export function SponsorForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SponsorInquiryInput>({ resolver: zodResolver(sponsorInquirySchema) });

  const onSubmit = async (values: SponsorInquiryInput) => {
    setSubmitting(true);
    setSubmitError(null);

    const formData = new FormData();
    formData.set("orgName", values.orgName);
    formData.set("contactName", values.contactName);
    formData.set("email", values.email);
    if (values.message) formData.set("message", values.message);

    const result = await submitSponsorInquiry(formData);
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error ?? "Something went wrong — try again.");
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <p className="border border-signal-green p-4 font-[var(--font-data)] text-sm text-signal-green">
        &gt; INQUIRY RECEIVED — we&apos;ll get back to you.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className={labelClass} htmlFor="orgName">
          Organization
        </label>
        <input id="orgName" className={inputClass} {...register("orgName")} />
        {errors.orgName && <p className={errorClass}>{errors.orgName.message}</p>}
      </div>
      <div>
        <label className={labelClass} htmlFor="contactName">
          Contact name
        </label>
        <input id="contactName" className={inputClass} {...register("contactName")} />
        {errors.contactName && <p className={errorClass}>{errors.contactName.message}</p>}
      </div>
      <div>
        <label className={labelClass} htmlFor="email">
          Email
        </label>
        <input id="email" type="email" className={inputClass} {...register("email")} />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>
      <div>
        <label className={labelClass} htmlFor="message">
          Message (optional)
        </label>
        <textarea id="message" rows={4} className={inputClass} {...register("message")} />
      </div>

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px]"
        aria-hidden="true"
        {...register("website" as never)}
      />

      {submitError && <p className={errorClass}>{submitError}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="border border-signal-green bg-signal-green px-6 py-3 font-[var(--font-display)] text-sm font-bold text-void hover:bg-transparent hover:text-signal-green disabled:opacity-50"
      >
        {submitting ? "SENDING…" : "SEND INQUIRY"}
      </button>
    </form>
  );
}
