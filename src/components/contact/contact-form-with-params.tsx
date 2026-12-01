"use client";

import { useSearchParams } from "next/navigation";

import { ContactForm } from "@/components/contact/contact-form";

/** Pre-selects the project type when arriving from a service (?service=slug). */
export function ContactFormWithParams() {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") ?? "";
  // Re-key so the uncontrolled select picks up a changed default.
  return <ContactForm key={service} defaultService={service} />;
}
