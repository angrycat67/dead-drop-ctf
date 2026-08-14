"use client";

import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registrationDetailsSchema,
  type RegistrationDetailsInput,
  MAX_SCREENSHOT_BYTES,
  ACCEPTED_SCREENSHOT_TYPES,
} from "@/lib/validation/registration";
import { compressImage } from "@/lib/compressImage";
import { submitRegistration } from "@/app/register/actions";
import { StepIndicator } from "@/components/register/StepIndicator";
import { CopyButton } from "@/components/ui/CopyButton";

const EMPTY_MEMBER = { name: "", college: "", collegeEmail: "", phone: "" };

const inputClass =
  "w-full border border-static-grey/40 bg-transparent px-3 py-2 text-signal-white placeholder:text-static-grey/60 focus:border-signal-green";
const labelClass = "mb-1 block font-[var(--font-data)] text-xs text-static-grey";
const errorClass = "mt-1 text-xs text-corruption-violet";
// Sticky on mobile so Back/Continue/Submit are always reachable without
// scrolling past a long form — static (normal flow) from md up.
const stickyFooterClass =
  "sticky bottom-0 -mx-4 flex gap-3 border-t border-static-grey/30 bg-void/95 px-4 py-4 backdrop-blur md:static md:mx-0 md:border-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none";

export function RegisterWizard() {
  const [step, setStep] = useState(0);
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [screenshotPreviewUrl, setScreenshotPreviewUrl] = useState<string | null>(null);
  const [screenshotError, setScreenshotError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [accessCode, setAccessCode] = useState<string | null>(null);

  const {
    register,
    control,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<RegistrationDetailsInput>({
    resolver: zodResolver(registrationDetailsSchema),
    defaultValues: {
      teamName: "",
      captain: { name: "", college: "", collegeEmail: "", phone: "" },
      members: [EMPTY_MEMBER], // Start with 1 member (minimum 2 total including captain)
    },
    mode: "onBlur",
  });

  const { fields, append, remove } = useFieldArray({ control, name: "members" });

  // Revoke the object URL on unmount too, not just on replacement.
  useEffect(() => {
    return () => {
      if (screenshotPreviewUrl) URL.revokeObjectURL(screenshotPreviewUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goNext = async () => {
    // Validate only the fields relevant to the step we're leaving, not the
    // whole form — so a typo in step 1 doesn't block navigating there from
    // step 2's error state.
    const fieldsToValidate: (keyof RegistrationDetailsInput | `members.${number}.${string}`)[] =
      step === 0 ? ["teamName", "captain"] : [];
    const valid = fieldsToValidate.length ? await trigger(fieldsToValidate as never) : true;
    if (valid) setStep((s) => s + 1);
  };

  const goBack = () => setStep((s) => Math.max(0, s - 1));

  const handleScreenshotChange = (file: File | null) => {
    setScreenshotError(null);
    // Revoke the previous preview URL before replacing it — object URLs
    // aren't garbage-collected automatically.
    if (screenshotPreviewUrl) URL.revokeObjectURL(screenshotPreviewUrl);

    if (!file) {
      setScreenshot(null);
      setScreenshotPreviewUrl(null);
      return;
    }
    if (!ACCEPTED_SCREENSHOT_TYPES.includes(file.type)) {
      setScreenshotError("Upload a JPG, PNG, or WebP image.");
      setScreenshotPreviewUrl(null);
      return;
    }
    if (file.size > MAX_SCREENSHOT_BYTES) {
      setScreenshotError("File's too large — 5MB max.");
      setScreenshotPreviewUrl(null);
      return;
    }
    setScreenshot(file);
    setScreenshotPreviewUrl(URL.createObjectURL(file));
  };

  const handleFinalSubmit = async () => {
    if (!screenshot) {
      setScreenshotError("Upload your payment screenshot to continue.");
      return;
    }
    setSubmitting(true);
    setSubmitError(null);

    try {
      const compressed = await compressImage(screenshot);
      const values = getValues();

      const formData = new FormData();
      formData.set("teamName", values.teamName);
      formData.set("captainName", values.captain.name);
      formData.set("captainCollege", values.captain.college);
      formData.set("captainEmail", values.captain.collegeEmail);
      formData.set("captainPhone", values.captain.phone);
      formData.set("members", JSON.stringify(values.members));
      formData.set("paymentScreenshot", compressed);

      const result = await submitRegistration(formData);

      if (!result.ok || !result.accessCode) {
        setSubmitError(result.error ?? "Something went wrong — try again.");
        setSubmitting(false);
        return;
      }

      setAccessCode(result.accessCode);
      setStep(3);
    } catch {
      setSubmitError("Something went wrong — try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 3 && accessCode) {
    const dashboardPath = `/dashboard/${accessCode}`;
    return (
      <div className="mx-auto max-w-xl px-4 py-20">
        <StepIndicator current={3} />
        <p className="mt-8 font-[var(--font-display)] text-sm text-signal-green">
          &gt; REGISTRATION RECEIVED
        </p>
        <h1 className="mt-2 font-[var(--font-display)] text-3xl font-bold text-signal-white">
          Save this link — it&apos;s the only way to check your status
        </h1>
        <p className="mt-4 text-static-grey">
          We don&apos;t send this by email. Bookmark it, screenshot it, or copy it somewhere safe
          right now.
        </p>
        <div className="mt-6 border border-signal-green p-4">
          <p className="break-all font-[var(--font-data)] text-signal-green">{dashboardPath}</p>
        </div>
        <div className="mt-4 flex gap-3">
          <CopyButton value={typeof window !== "undefined" ? window.location.origin + dashboardPath : dashboardPath} />
          <a
            href={dashboardPath}
            className="border border-static-grey/50 px-4 py-2 font-[var(--font-display)] text-sm text-static-grey hover:border-signal-green hover:text-signal-green"
          >
            VIEW STATUS →
          </a>
        </div>
        <p className="mt-6 text-xs text-static-grey">
          Lost this link later? Contact the organizer directly — see the footer.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <StepIndicator current={step} />

      {step === 0 && (
        <div className="mt-8 space-y-6">
          <h1 className="font-[var(--font-display)] text-2xl font-bold text-signal-white">
            Team &amp; captain
          </h1>
          <div>
            <label className={labelClass} htmlFor="teamName">
              Team name
            </label>
            <input id="teamName" className={inputClass} {...register("teamName")} />
            {errors.teamName && <p className={errorClass}>{errors.teamName.message}</p>}
          </div>
          <div>
            <label className={labelClass} htmlFor="captainName">
              Captain name
            </label>
            <input id="captainName" className={inputClass} {...register("captain.name")} />
            {errors.captain?.name && <p className={errorClass}>{errors.captain.name.message}</p>}
          </div>
          <div>
            <label className={labelClass} htmlFor="captainCollege">
              Captain college
            </label>
            <input id="captainCollege" className={inputClass} {...register("captain.college")} />
            {errors.captain?.college && (
              <p className={errorClass}>{errors.captain.college.message}</p>
            )}
          </div>
          <div>
            <label className={labelClass} htmlFor="captainEmail">
              Captain college email
            </label>
            <input
              id="captainEmail"
              type="email"
              className={inputClass}
              {...register("captain.collegeEmail")}
            />
            {errors.captain?.collegeEmail && (
              <p className={errorClass}>{errors.captain.collegeEmail.message}</p>
            )}
          </div>
          <div>
            <label className={labelClass} htmlFor="captainPhone">
              Captain phone (required)
            </label>
            <input id="captainPhone" className={inputClass} {...register("captain.phone")} />
            {errors.captain?.phone && <p className={errorClass}>{errors.captain.phone.message}</p>}
          </div>

          {/* Honeypot — hidden from real users via CSS, visible to most bots that fill every field */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            className="absolute left-[-9999px]"
            aria-hidden="true"
            {...register("website" as never)}
          />

          <div className={stickyFooterClass}>
            <button
              type="button"
              onClick={goNext}
              className="border border-signal-green bg-signal-green px-6 py-3 font-[var(--font-display)] text-sm font-bold text-void hover:bg-transparent hover:text-signal-green"
            >
              CONTINUE →
            </button>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="mt-8 space-y-6">
          <h1 className="font-[var(--font-display)] text-2xl font-bold text-signal-white">
            Team members
          </h1>
          <p className="text-sm text-static-grey">
            At least 1 additional member required (2-3 people total including captain). No solo teams.
          </p>

          {fields.map((field, index) => (
            <div key={field.id} className="space-y-3 border border-static-grey/30 p-4">
              <div className="flex items-center justify-between">
                <span className="font-[var(--font-data)] text-xs text-static-grey">
                  MEMBER {index + 2}
                </span>
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="text-xs text-corruption-violet hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div>
                <label className={labelClass}>Name</label>
                <input className={inputClass} {...register(`members.${index}.name`)} />
                {errors.members?.[index]?.name && (
                  <p className={errorClass}>{errors.members[index]?.name?.message}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>College</label>
                <input className={inputClass} {...register(`members.${index}.college`)} />
                {errors.members?.[index]?.college && (
                  <p className={errorClass}>{errors.members[index]?.college?.message}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>College email</label>
                <input
                  type="email"
                  className={inputClass}
                  {...register(`members.${index}.collegeEmail`)}
                />
                {errors.members?.[index]?.collegeEmail && (
                  <p className={errorClass}>{errors.members[index]?.collegeEmail?.message}</p>
                )}
              </div>
              <div>
                <label className={labelClass}>Phone (optional)</label>
                <input className={inputClass} {...register(`members.${index}.phone`)} />
              </div>
            </div>
          ))}

          {fields.length < 2 && (
            <button
              type="button"
              onClick={() => append(EMPTY_MEMBER)}
              className="border border-static-grey/50 px-4 py-2 font-[var(--font-display)] text-sm text-static-grey hover:border-signal-green hover:text-signal-green"
            >
              + ADD MEMBER
            </button>
          )}

          <div className={stickyFooterClass}>
            <button
              type="button"
              onClick={goBack}
              className="border border-static-grey/50 px-6 py-3 font-[var(--font-display)] text-sm text-static-grey hover:text-signal-green"
            >
              ← BACK
            </button>
            <button
              type="button"
              onClick={goNext}
              className="border border-signal-green bg-signal-green px-6 py-3 font-[var(--font-display)] text-sm font-bold text-void hover:bg-transparent hover:text-signal-green"
            >
              CONTINUE →
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-8 space-y-6">
          <h1 className="font-[var(--font-display)] text-2xl font-bold text-signal-white">
            Payment
          </h1>
          <p className="text-sm text-static-grey">
            ₹300 per team. Scan the QR below, then upload a screenshot of the completed payment.
          </p>

          <div className="flex h-48 w-48 items-center justify-center border border-static-grey/40 font-[var(--font-data)] text-xs text-static-grey">
            {/* TODO: swap for the real QR code image once UPI details are locked */}
            QR PLACEHOLDER
          </div>

          <div>
            <label className={labelClass} htmlFor="screenshot">
              Payment screenshot
            </label>
            <input
              id="screenshot"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="text-sm text-static-grey"
              onChange={(e) => handleScreenshotChange(e.target.files?.[0] ?? null)}
            />
            {screenshotError && <p className={errorClass}>{screenshotError}</p>}
            {screenshot && !screenshotError && (
              <p className="mt-1 text-xs text-signal-green">✓ {screenshot.name} selected</p>
            )}
            {screenshotPreviewUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={screenshotPreviewUrl}
                alt="Payment screenshot preview"
                className="mt-3 max-h-40 border border-static-grey/40"
              />
            )}
          </div>

          {submitError && <p className={errorClass}>{submitError}</p>}

          <div className={stickyFooterClass}>
            <button
              type="button"
              onClick={goBack}
              disabled={submitting}
              className="border border-static-grey/50 px-6 py-3 font-[var(--font-display)] text-sm text-static-grey hover:text-signal-green disabled:opacity-50"
            >
              ← BACK
            </button>
            <button
              type="button"
              onClick={handleFinalSubmit}
              disabled={submitting}
              className="border border-signal-green bg-signal-green px-6 py-3 font-[var(--font-display)] text-sm font-bold text-void hover:bg-transparent hover:text-signal-green disabled:opacity-50"
            >
              {submitting ? "SUBMITTING…" : "SUBMIT REGISTRATION"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
