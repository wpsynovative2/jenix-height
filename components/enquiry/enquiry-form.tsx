"use client";

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";

import { CheckIcon, ChevronIcon, DownloadIcon } from "@/components/icons";
import { downloadBrochure, getAttribution, rememberLead } from "@/lib/lead-client";
import { SITE } from "@/lib/site";
import { btn } from "@/lib/ui";
import {
  CONFIGURATION_OPTIONS,
  formatIndianMobile,
  normalizeIndianMobile,
  sanitizePhoneInput,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryInput,
  type Intent,
} from "@/lib/validation";

export type EnquiryFormProps = {
  intent: Intent;
  /** where the form was opened from, e.g. "hero" or "floor-plans" — saved with the lead */
  source: string;
  configuration?: string;
  /** extra detail saved with the lead, e.g. the unit the visitor was looking at */
  context?: string;
  variant?: "modal" | "section";
  onSuccess?: () => void;
};

const SUBMIT_LABEL: Record<Intent, string> = {
  general: "Request a call back",
  brochure: "Download brochure",
  price: "Get the price",
  visit: "Book my site visit",
};

const FIELD_ORDER: (keyof EnquiryInput)[] = ["name", "phone", "email", "configuration", "message", "consent"];

const inputClass =
  "w-full rounded-md border border-cocoa/20 bg-white/75 px-4 py-3 text-base text-cocoa placeholder:text-cocoa/40 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/25 aria-[invalid=true]:border-rust-600 aria-[invalid=true]:ring-rust-600/15";

const FALLBACK_ERROR = `We couldn't send your details just now. Try again, or call us on ${SITE.phones[0].display}.`;

export function EnquiryForm({ intent, source, configuration, context, variant = "section", onSuccess }: EnquiryFormProps) {
  const uid = useId();
  const fieldId = (field: keyof EnquiryInput) => `${uid}-${field}`;

  const [values, setValues] = useState<EnquiryInput>({
    name: "",
    phone: "",
    email: "",
    configuration: configuration ?? "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryInput, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function onChange(field: keyof EnquiryInput) {
    return (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const target = event.target;
      let value: string | boolean =
        target instanceof HTMLInputElement && target.type === "checkbox" ? target.checked : target.value;
      if (field === "phone" && typeof value === "string") value = sanitizePhoneInput(value);
      const next = { ...values, [field]: value };
      setValues(next);
      // Once a field has shown an error, re-check it as the visitor fixes it.
      if (touched[field] || errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: validateEnquiry(next)[field] }));
      }
    };
  }

  function onBlur(field: keyof EnquiryInput) {
    return () => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      // Don't flag an untouched-but-empty field just because focus passed through it.
      const value = values[field];
      if (typeof value === "string" && value === "" && !errors[field]) return;
      setErrors((prev) => ({ ...prev, [field]: validateEnquiry(values)[field] }));
    };
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const found = validateEnquiry(values);
    setErrors(found);
    setTouched({ name: true, phone: true, email: true, configuration: true, message: true, consent: true });
    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          name: values.name.trim().replace(/\s+/g, " "),
          email: values.email.trim(),
          phone: normalizeIndianMobile(values.phone),
          intent,
          source,
          context: context ?? "",
          page: window.location.href,
          company: honeypot.current?.value ?? "",
          elapsedMs: Date.now() - startedAt.current,
          ...getAttribution(),
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok: boolean; message?: string; errors?: EnquiryErrors }
        | null;

      if (response.ok && data?.ok) {
        setStatus("success");
        rememberLead();
        if (intent === "brochure") downloadBrochure();
        onSuccess?.();
        return;
      }
      if (data?.errors) setErrors(data.errors);
      setServerMessage(data?.message ?? FALLBACK_ERROR);
      setStatus("error");
    } catch {
      setServerMessage(FALLBACK_ERROR);
      setStatus("error");
    }
  }

  if (status === "success") {
    const firstName = values.name.trim().split(" ")[0];
    return (
      <div className="py-6 text-center" role="status" aria-live="polite">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-gold/60 text-gold">
          <CheckIcon width={26} height={26} />
        </span>
        <p className="mt-6 font-display text-3xl text-cocoa">Thank you, {firstName}.</p>
        <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-cocoa-soft">
          {intent === "brochure"
            ? "Your brochure download has started. "
            : ""}
          Our team will call you on {formatIndianMobile(values.phone)} shortly.
        </p>
        {intent === "brochure" && (
          <a href={SITE.brochure.href} download={SITE.brochure.fileName} className={`${btn.outline} mt-6`}>
            <DownloadIcon /> Download again
          </a>
        )}
        <p className="mt-6 text-sm text-cocoa-soft">
          Need us sooner? Call{" "}
          <a className="font-medium text-rust underline-offset-4 hover:underline" href={`tel:${SITE.phones[0].tel}`}>
            {SITE.phones[0].display}
          </a>
        </p>
      </div>
    );
  }

  const showMessage = variant === "section" || intent === "visit";
  const errorFor = (field: keyof EnquiryInput) => (touched[field] || status === "error" ? errors[field] : undefined);

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5" aria-describedby={serverMessage ? `${uid}-server` : undefined}>
      <Field id={fieldId("name")} label="Full name" error={errorFor("name")}>
        <input
          id={fieldId("name")}
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          onChange={onChange("name")}
          onBlur={onBlur("name")}
          aria-invalid={Boolean(errorFor("name"))}
          aria-describedby={errorFor("name") ? `${fieldId("name")}-error` : undefined}
          className={inputClass}
          maxLength={60}
          required
        />
      </Field>

      <Field
        id={fieldId("phone")}
        label="Mobile number"
        error={errorFor("phone")}
        hint="10-digit Indian mobile number"
      >
        <div
          className="flex rounded-md border border-cocoa/20 bg-white/75 transition focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/25 has-[input[aria-invalid=true]]:border-rust-600"
        >
          <span className="flex items-center border-r border-cocoa/15 px-3.5 text-base text-cocoa-soft select-none" aria-hidden="true">
            +91
          </span>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="98765 43210"
            value={values.phone}
            onChange={onChange("phone")}
            onBlur={onBlur("phone")}
            aria-invalid={Boolean(errorFor("phone"))}
            aria-describedby={`${fieldId("phone")}-${errorFor("phone") ? "error" : "hint"}`}
            className="w-full min-w-0 bg-transparent px-4 py-3 text-base tracking-[0.04em] text-cocoa placeholder:text-cocoa/40 outline-none"
            required
          />
        </div>
      </Field>

      <div className={variant === "section" ? "grid gap-5 sm:grid-cols-2" : "grid gap-5"}>
        <Field id={fieldId("email")} label="Email" optional error={errorFor("email")}>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={values.email}
            onChange={onChange("email")}
            onBlur={onBlur("email")}
            aria-invalid={Boolean(errorFor("email"))}
            aria-describedby={errorFor("email") ? `${fieldId("email")}-error` : undefined}
            className={inputClass}
            maxLength={120}
          />
        </Field>

        <Field id={fieldId("configuration")} label="Interested in" optional error={errorFor("configuration")}>
          <div className="relative">
            <select
              id={fieldId("configuration")}
              name="configuration"
              value={values.configuration}
              onChange={onChange("configuration")}
              aria-invalid={Boolean(errorFor("configuration"))}
              className={`${inputClass} appearance-none pr-10`}
            >
              <option value="">Choose a home type</option>
              {CONFIGURATION_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronIcon
              direction="down"
              width={16}
              height={16}
              className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-cocoa-soft"
            />
          </div>
        </Field>
      </div>

      {showMessage && (
        <Field
          id={fieldId("message")}
          label={intent === "visit" ? "Preferred day and time" : "Message"}
          optional
          error={errorFor("message")}
        >
          <textarea
            id={fieldId("message")}
            name="message"
            rows={variant === "section" ? 3 : 2}
            placeholder={intent === "visit" ? "For example, Saturday morning" : "Floor preference, budget or any question"}
            value={values.message}
            onChange={onChange("message")}
            onBlur={onBlur("message")}
            aria-invalid={Boolean(errorFor("message"))}
            className={`${inputClass} resize-none`}
            maxLength={600}
          />
        </Field>
      )}

      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${uid}-company`}>Company</label>
        <input ref={honeypot} id={`${uid}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor={fieldId("consent")} className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-cocoa-soft">
          <input
            id={fieldId("consent")}
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={onChange("consent")}
            aria-invalid={Boolean(errorFor("consent"))}
            aria-describedby={errorFor("consent") ? `${fieldId("consent")}-error` : undefined}
            className="mt-0.5 size-[18px] shrink-0 cursor-pointer accent-rust"
          />
          <span>
            I agree to be contacted by Jenix Heights and its representatives by call, SMS, WhatsApp or email about this
            project. This overrides any DND/NDNC registration.
          </span>
        </label>
        {errorFor("consent") && (
          <p id={`${fieldId("consent")}-error`} className="mt-1.5 pl-[30px] text-[13px] text-rust-600">
            {errorFor("consent")}
          </p>
        )}
      </div>

      {serverMessage && (
        <p id={`${uid}-server`} role="alert" className="rounded-md border border-rust-600/30 bg-rust/5 px-4 py-3 text-sm text-rust-600">
          {serverMessage}
        </p>
      )}

      <button type="submit" className={`${btn.primary} w-full`} disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory" aria-hidden="true" />
            Sending…
          </>
        ) : (
          SUBMIT_LABEL[intent]
        )}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-[13px] font-medium tracking-[0.02em] text-cocoa">
        {label}
        {optional && <span className="text-xs font-normal text-cocoa-soft/80">Optional</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] text-rust-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[13px] text-cocoa-soft/80">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
