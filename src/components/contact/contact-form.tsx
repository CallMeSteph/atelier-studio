"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, RotateCcw } from "lucide-react";
import Link from "next/link";

import {
  MESSAGE_MAX,
  readContactForm,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/components/contact/validation";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

const budgets = [
  "Under €100k",
  "€100k – €500k",
  "€500k – €1.5m",
  "Over €1.5m",
  "Not yet defined",
];

/** Field order, used to focus the first invalid field. */
const fieldOrder: (keyof ContactValues)[] = [
  "name",
  "email",
  "phone",
  "service",
  "budget",
  "location",
  "message",
  "acknowledge",
];

const fieldLabels: Record<keyof ContactValues, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  service: "Project type",
  budget: "Budget",
  location: "Project location",
  message: "Message",
  acknowledge: "Acknowledgement",
};

type Status = "idle" | "invalid" | "success";

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedName, setSubmittedName] = useState("");
  const [messageLength, setMessageLength] = useState(0);
  const [attempted, setAttempted] = useState(false);

  const validService = services.some((s) => s.slug === defaultService) ? defaultService : "";
  const fieldId = (name: keyof ContactValues) => `${id}-${name}`;
  const errorId = (name: keyof ContactValues) => `${id}-${name}-error`;

  // After the first submit attempt, re-validate as the visitor corrects fields.
  const revalidate = () => {
    if (!attempted || !formRef.current) return;
    const next = validateContact(readContactForm(formRef.current));
    setErrors(next);
    if (Object.keys(next).length === 0) setStatus("idle");
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = readContactForm(form);
    const nextErrors = validateContact(values);
    setAttempted(true);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("invalid");
      // Move focus to the error summary so screen reader users hear it.
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    // No backend is connected: the message is validated, then discarded.
    setSubmittedName(values.name.split(" ")[0]);
    setStatus("success");
    form.reset();
    setMessageLength(0);
    setAttempted(false);
    requestAnimationFrame(() => successRef.current?.focus());
  };

  const reset = () => {
    setStatus("idle");
    setErrors({});
  };

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="animate-fade-up border border-line bg-surface p-8 outline-none sm:p-12"
      >
        <CheckCircle2 aria-hidden strokeWidth={1} className="size-10 text-bronze" />
        <h2 className="mt-8 font-serif text-4xl font-light">
          Thank you{submittedName ? `, ${submittedName}` : ""}.
        </h2>
        <p className="mt-6 max-w-lg leading-relaxed text-ink-soft">
          Your enquiry passed every check and the form is working as designed.
        </p>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
          Please note: ATELIER is a fictional portfolio concept and this form is not connected
          to any email service or backend. <strong className="font-medium text-ink">Your
          message has not been sent or stored anywhere</strong>, and it was cleared from the
          page.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-sm tracking-wide text-canvas transition-colors duration-500 hover:bg-bronze-deep"
          >
            <RotateCcw aria-hidden strokeWidth={1.25} className="size-4" />
            Write another message
          </button>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 border-b border-current pb-1 text-sm hover:text-bronze"
          >
            Browse projects
            <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-4" />
          </Link>
        </div>
      </div>
    );
  }

  const errorEntries = fieldOrder.filter((name) => errors[name]);

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      onChange={revalidate}
      aria-describedby={`${id}-note`}
      className="flex flex-col gap-8"
    >
      {status === "invalid" && errorEntries.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby={`${id}-summary-title`}
          className="border border-error/40 bg-error/5 p-5 text-sm outline-none"
        >
          <p id={`${id}-summary-title`} className="flex items-center gap-2 font-medium text-error">
            <AlertCircle aria-hidden strokeWidth={1.5} className="size-4" />
            {errorEntries.length === 1
              ? "There is 1 problem with your enquiry"
              : `There are ${errorEntries.length} problems with your enquiry`}
          </p>
          <ul className="mt-3 space-y-1.5 pl-6">
            {errorEntries.map((name) => (
              <li key={name}>
                <a
                  href={`#${fieldId(name)}`}
                  className="text-ink underline decoration-error/50 underline-offset-4 hover:decoration-error"
                >
                  {fieldLabels[name]}: {errors[name]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-8 sm:grid-cols-2">
        <Field label="Name" required htmlFor={fieldId("name")} error={errors.name} errorId={errorId("name")}>
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            aria-required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? errorId("name") : undefined}
            className={inputClass(errors.name)}
          />
        </Field>

        <Field label="Email" required htmlFor={fieldId("email")} error={errors.email} errorId={errorId("email")}>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            aria-required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? errorId("email") : undefined}
            className={inputClass(errors.email)}
          />
        </Field>

        <Field label="Phone" hint="Optional" htmlFor={fieldId("phone")} error={errors.phone} errorId={errorId("phone")}>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? errorId("phone") : undefined}
            className={inputClass(errors.phone)}
          />
        </Field>

        <Field label="Project location" hint="Optional" htmlFor={fieldId("location")}>
          <input
            id={fieldId("location")}
            name="location"
            type="text"
            autoComplete="address-level2"
            placeholder="City, country"
            className={inputClass()}
          />
        </Field>

        <Field label="Project type" required htmlFor={fieldId("service")} error={errors.service} errorId={errorId("service")}>
          <select
            id={fieldId("service")}
            name="service"
            defaultValue={validService}
            aria-required
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? errorId("service") : undefined}
            className={cn(inputClass(errors.service), "appearance-none bg-[length:12px] bg-[right_0.25rem_center] bg-no-repeat pr-8")}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='%236b655b' stroke-width='1.2'%3E%3Cpath d='M2 4.5 6 8.5l4-4'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
            <option value="other">Something else</option>
          </select>
        </Field>

        <Field label="Estimated budget" hint="Optional" htmlFor={fieldId("budget")}>
          <select
            id={fieldId("budget")}
            name="budget"
            defaultValue=""
            className={cn(inputClass(), "appearance-none bg-[length:12px] bg-[right_0.25rem_center] bg-no-repeat pr-8")}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='%236b655b' stroke-width='1.2'%3E%3Cpath d='M2 4.5 6 8.5l4-4'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">Prefer not to say</option>
            {budgets.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        label="Tell us about your project"
        required
        htmlFor={fieldId("message")}
        error={errors.message}
        errorId={errorId("message")}
        counter={`${messageLength} / ${MESSAGE_MAX}`}
      >
        <textarea
          id={fieldId("message")}
          name="message"
          rows={6}
          maxLength={MESSAGE_MAX}
          aria-required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? errorId("message") : undefined}
          onInput={(event) => setMessageLength(event.currentTarget.value.length)}
          placeholder="The site, the brief, your timeline — whatever you know so far."
          className={cn(inputClass(errors.message), "resize-y leading-relaxed")}
        />
      </Field>

      <div>
        <label htmlFor={fieldId("acknowledge")} className="flex cursor-pointer items-start gap-4 text-sm leading-relaxed text-ink-soft">
          <input
            id={fieldId("acknowledge")}
            name="acknowledge"
            type="checkbox"
            aria-required
            aria-invalid={Boolean(errors.acknowledge)}
            aria-describedby={errors.acknowledge ? errorId("acknowledge") : undefined}
            className="mt-0.5 size-5 shrink-0 cursor-pointer accent-ink"
          />
          <span>
            I understand this is a demonstration form for a fictional studio and that my message
            will not be sent. <span aria-hidden className="text-bronze">*</span>
          </span>
        </label>
        {errors.acknowledge && (
          <p id={errorId("acknowledge")} className="mt-2 pl-9 text-sm text-error">
            {errors.acknowledge}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${id}-note`} className="max-w-sm text-xs leading-relaxed text-muted">
          Fields marked <span className="text-bronze">*</span> are required. This form validates
          your entry in the browser only — no data leaves this page.
        </p>
        <button
          type="submit"
          className="group inline-flex shrink-0 items-center justify-center gap-4 bg-ink px-8 py-4 text-sm tracking-wide text-canvas transition-colors duration-500 hover:bg-bronze-deep"
        >
          Send enquiry
          <ArrowUpRight
            aria-hidden
            strokeWidth={1.25}
            className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </form>
  );
}

function inputClass(error?: string) {
  return cn(
    "w-full border-0 border-b bg-transparent px-0 py-3 text-base text-ink transition-colors duration-300 placeholder:text-muted/60",
    "focus:border-ink focus:ring-0 focus:outline-none focus-visible:outline-none",
    error ? "border-error" : "border-line hover:border-muted",
  );
}

type FieldProps = {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string;
  errorId?: string;
  counter?: string;
  children: ReactNode;
};

function Field({ label, htmlFor, required, hint, error, errorId, counter, children }: FieldProps) {
  return (
    <div className="flex flex-col">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={htmlFor} className="eyebrow text-ink">
          {label}
          {required && (
            <span aria-hidden className="ml-1 text-bronze">
              *
            </span>
          )}
        </label>
        {(hint || counter) && (
          <span className="text-xs text-muted" aria-hidden={counter ? true : undefined}>
            {counter ?? hint}
          </span>
        )}
      </div>
      {children}
      {error && (
        <p id={errorId} className="mt-2 flex items-center gap-1.5 text-sm text-error">
          <AlertCircle aria-hidden strokeWidth={1.5} className="size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
