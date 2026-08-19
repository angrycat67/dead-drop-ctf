"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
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
import { TerminalWindow } from "@/components/ui/TerminalWindow";

const EMPTY_MEMBER = { name: "", college: "", collegeEmail: "", phone: "" };

const inputClass =
  "w-full border border-static-grey/30 bg-[#050505] px-3 py-2 font-[var(--font-data)] text-sm text-signal-white placeholder:text-static-grey/40 focus:border-signal-green focus:outline-none transition-colors";
const labelClass = "mb-2 block font-[var(--font-data)] text-xs text-static-grey/90";
const errorClass = "mt-2 font-[var(--font-data)] text-xs text-corruption-violet";
const stickyFooterClass =
  "sticky bottom-0 -mx-6 -mb-6 mt-8 flex gap-3 border-t border-static-grey/20 bg-[#0a0a0a]/95 px-6 py-4 backdrop-blur md:static md:mx-0 md:mb-0 md:mt-8 md:border-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none";

const STEP_TITLES = [
  "$ ./register captain",
  "$ ./register members",
  "$ ./register payment",
  "$ ./register status",
];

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
      members: [EMPTY_MEMBER],
    },
    mode: "onBlur",
  });

  const { fields, append, remove } = useFieldArray({ control, name: "members" });

  useEffect(() => {
    return () => {
      if (screenshotPreviewUrl) URL.revokeObjectURL(screenshotPreviewUrl);
    };
  }, [screenshotPreviewUrl]);

  const goNext = async () => {
    const fieldsToValidate: (keyof RegistrationDetailsInput | `members.${number}.${string}`)[] =
      step === 0 ? ["teamName", "captain"] : step === 1 ? ["members"] : [];
    const valid = fieldsToValidate.length ? await trigger(fieldsToValidate as never) : true;
    if (valid) setStep((s) => s + 1);
  };

  const goBack = () => setStep((s) => Math.max(0, s - 1));

  const handleScreenshotChange = (file: File | null) => {
    setScreenshotError(null);
    setScreenshot(null);

    if (screenshotPreviewUrl) {
      URL.revokeObjectURL(screenshotPreviewUrl);
      setScreenshotPreviewUrl(null);
    }

    if (!file) return;
    if (!ACCEPTED_SCREENSHOT_TYPES.includes(file.type)) {
      setScreenshotError("Upload a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > MAX_SCREENSHOT_BYTES) {
      setScreenshotError("File's too large — 2MB max.");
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

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-12 sm:py-16">
      <div className="mb-6 flex justify-center">
        <StepIndicator current={step} />
      </div>

      <TerminalWindow title={STEP_TITLES[step]} maxWidth="4xl" minHeight="lg">
        {step === 0 && (
          <div className="flex grow flex-col justify-between space-y-6">
            <div className="space-y-8">
              <div>
                <h2 className="font-[var(--font-display)] text-lg font-bold text-signal-white">
                  TEAM &amp; CAPTAIN DETAILS
                </h2>
                <p className="mt-1 font-[var(--font-data)] text-xs text-static-grey/60">
                  # Fill in primary contact and team identity
                </p>
              </div>

              <div>
                <label className={labelClass} htmlFor="teamName">
                  team_name
                </label>
                <input
                  id="teamName"
                  placeholder="e.g. CyberPhantoms"
                  className={inputClass}
                  {...register("teamName")}
                />
                {errors.teamName && (
                  <p className={errorClass}>{errors.teamName.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="captainName">
                    captain_name
                  </label>
                  <input
                    id="captainName"
                    placeholder="Full Name"
                    className={inputClass}
                    {...register("captain.name")}
                  />
                  {errors.captain?.name && (
                    <p className={errorClass}>{errors.captain.name.message}</p>
                  )}
                </div>

                <div>
                  <label className={labelClass} htmlFor="captainCollege">
                    captain_college
                  </label>
                  <input
                    id="captainCollege"
                    placeholder="University / College Name"
                    className={inputClass}
                    {...register("captain.college")}
                  />
                  {errors.captain?.college && (
                    <p className={errorClass}>{errors.captain.college.message}</p>
                  )}
                </div>

                <div>
                  <label className={labelClass} htmlFor="captainEmail">
                    captain_college_email
                  </label>
                  <input
                    id="captainEmail"
                    type="email"
                    placeholder="captain@college.edu"
                    className={inputClass}
                    {...register("captain.collegeEmail")}
                  />
                  {errors.captain?.collegeEmail && (
                    <p className={errorClass}>{errors.captain.collegeEmail.message}</p>
                  )}
                </div>

                <div>
                  <label className={labelClass} htmlFor="captainPhone">
                    captain_phone
                  </label>
                  <input
                    id="captainPhone"
                    placeholder="10-digit phone number"
                    className={inputClass}
                    {...register("captain.phone")}
                  />
                  {errors.captain?.phone && (
                    <p className={errorClass}>{errors.captain.phone.message}</p>
                  )}
                </div>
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
            </div>

            <div className={stickyFooterClass}>
              <button
                type="button"
                onClick={goNext}
                className="border border-corruption-violet bg-corruption-violet px-6 py-2.5 font-[var(--font-display)] text-sm font-bold text-void transition-colors hover:bg-transparent hover:text-corruption-violet"
              >
                ./continue
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="flex grow flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div>
                <h2 className="font-[var(--font-display)] text-lg font-bold text-signal-white">
                  TEAM MEMBERS
                </h2>
                <p className="mt-1 font-[var(--font-data)] text-xs text-static-grey/60">
                  # Min 1 additional member required (2-3 people total including captain)
                </p>
              </div>

              {fields.map((field, index) => (
                <div
                  key={field.id}
                  className="space-y-4 border border-static-grey/20 bg-[#050505] p-5"
                >
                  <div className="flex items-center justify-between border-b border-static-grey/20 pb-2">
                    <span className="font-[var(--font-data)] text-xs font-bold text-signal-green">
                      [MEMBER_0{index + 2}]
                    </span>
                    {fields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        className="font-[var(--font-data)] text-xs text-corruption-violet hover:underline"
                      >
                        [remove]
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>name</label>
                      <input
                        placeholder="Member Name"
                        className={inputClass}
                        {...register(`members.${index}.name`)}
                      />
                      {errors.members?.[index]?.name && (
                        <p className={errorClass}>
                          {errors.members[index]?.name?.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>
                        college <span className="text-static-grey/40">(optional)</span>
                      </label>
                      <input
                        placeholder="Member College (leave blank if same)"
                        className={inputClass}
                        {...register(`members.${index}.college`)}
                      />
                      {errors.members?.[index]?.college && (
                        <p className={errorClass}>
                          {errors.members[index]?.college?.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>college_email</label>
                      <input
                        type="email"
                        placeholder="member@college.edu"
                        className={inputClass}
                        {...register(`members.${index}.collegeEmail`)}
                      />
                      {errors.members?.[index]?.collegeEmail && (
                        <p className={errorClass}>
                          {errors.members[index]?.collegeEmail?.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelClass}>phone</label>
                      <input
                        placeholder="10-digit phone number"
                        className={inputClass}
                        {...register(`members.${index}.phone`)}
                      />
                      {errors.members?.[index]?.phone && (
                        <p className={errorClass}>
                          {errors.members[index]?.phone?.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {fields.length < 2 && (
                <button
                  type="button"
                  onClick={() => append(EMPTY_MEMBER)}
                  className="border border-static-grey/40 px-4 py-2 font-[var(--font-display)] text-xs text-static-grey hover:border-signal-green hover:text-signal-green"
                >
                  + ADD MEMBER
                </button>
              )}
            </div>

            <div className={stickyFooterClass}>
              <button
                type="button"
                onClick={goBack}
                className="border border-static-grey/40 px-5 py-2.5 font-[var(--font-display)] text-sm text-static-grey hover:text-signal-white"
              >
                ← back
              </button>
              <button
                type="button"
                onClick={goNext}
                className="border border-corruption-violet bg-corruption-violet px-6 py-2.5 font-[var(--font-display)] text-sm font-bold text-void transition-colors hover:bg-transparent hover:text-corruption-violet"
              >
                ./continue
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex grow flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <h2 className="font-[var(--font-display)] text-lg font-bold text-signal-white">
                  PAYMENT VERIFICATION
                </h2>
                <p className="mt-1 font-[var(--font-data)] text-xs text-static-grey/60">
                  # ₹300 per team. Scan QR code, then attach payment screenshot.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 items-center">
                <div className="flex flex-col items-center justify-center gap-3 border border-dashed border-static-grey/30 bg-[#050505] p-5 text-center">
                  <div className="overflow-hidden rounded bg-white p-2 border border-static-grey/30 shadow-md">
                    <Image
                      src="/qr_code.jpg"
                      alt="Dead Drop CTF UPI Payment QR Code"
                      width={200}
                      height={200}
                      className="h-48 w-48 object-contain"
                      priority
                    />
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-[var(--font-data)] text-xs text-signal-green">
                      UPI ID: abhayemmanuel05@oksbi
                    </p>
                    <p className="font-[var(--font-data)] text-xs text-static-grey/60">
                      Amount: ₹300.00
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className={labelClass} htmlFor="screenshot">
                      upload_screenshot
                    </label>
                    <input
                      id="screenshot"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="w-full border border-static-grey/30 bg-[#050505] p-3 font-[var(--font-data)] text-xs text-static-grey file:mr-3 file:border file:border-static-grey/40 file:bg-transparent file:px-3 file:py-1.5 file:font-[var(--font-data)] file:text-xs file:text-signal-green hover:file:border-signal-green"
                      onChange={(e) => handleScreenshotChange(e.target.files?.[0] ?? null)}
                    />
                    {screenshotError && (
                      <p className={errorClass}>&gt; error: {screenshotError}</p>
                    )}
                    {screenshot && !screenshotError && (
                      <p className="mt-1 font-[var(--font-data)] text-xs text-signal-green">
                        ✓ {screenshot.name} attached
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p className={errorClass}>&gt; error: {submitError}</p>
                  )}
                </div>
              </div>
            </div>

            <div className={stickyFooterClass}>
              <button
                type="button"
                onClick={goBack}
                disabled={submitting}
                className="border border-static-grey/40 px-5 py-2.5 font-[var(--font-display)] text-sm text-static-grey hover:text-signal-white disabled:opacity-50"
              >
                ← back
              </button>
              <button
                type="button"
                onClick={handleFinalSubmit}
                disabled={submitting}
                className="border border-signal-green bg-signal-green px-6 py-2.5 font-[var(--font-display)] text-sm font-bold text-void transition-colors hover:bg-transparent hover:text-signal-green disabled:opacity-50"
              >
                {submitting ? "SUBMITTING_DATA…" : "./submit_registration"}
              </button>
            </div>
          </div>
        )}

        {step === 3 && accessCode && (
          <div className="flex grow flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <p className="font-[var(--font-data)] text-xs text-signal-green">
                  ✓ [REGISTRATION_CONFIRMED]
                </p>
                <h2 className="mt-1 font-[var(--font-display)] text-xl font-bold text-signal-white">
                  SAVE YOUR ACCESS CODE
                </h2>
                <p className="mt-2 font-[var(--font-data)] text-xs text-static-grey">
                  Write it down or copy it now. This code is your unique identifier to check registration approval status.
                </p>
              </div>

              <div className="border border-signal-green/40 bg-[#050505] p-5">
                <span className="font-[var(--font-data)] text-xs text-static-grey/60 block mb-1">
                  access_code:
                </span>
                <p className="break-all font-[var(--font-data)] text-xl font-bold text-signal-green">
                  {accessCode}
                </p>
                <span className="font-[var(--font-data)] text-xs text-static-grey/60 block mt-3 mb-1">
                  status_url:
                </span>
                <p className="break-all font-[var(--font-data)] text-sm text-signal-white">
                  /dashboard/{accessCode}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <CopyButton
                  value={
                    typeof window !== "undefined"
                      ? `${window.location.origin}/dashboard/${accessCode}`
                      : `/dashboard/${accessCode}`
                  }
                />
                <a
                  href={`/dashboard/${accessCode}`}
                  className="border border-corruption-violet bg-corruption-violet px-5 py-2 font-[var(--font-display)] text-sm font-bold text-void transition-colors hover:bg-transparent hover:text-corruption-violet"
                >
                  ./view_status
                </a>
              </div>
            </div>

            <p className="font-[var(--font-data)] text-xs text-static-grey/60">
              # Lost the link? Contact CTF organizers with your team name.
            </p>
          </div>
        )}
      </TerminalWindow>
    </div>
  );
}
