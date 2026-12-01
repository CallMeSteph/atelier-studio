import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { ContactFormWithParams } from "@/components/contact/contact-form-with-params";
import { PageTransition } from "@/components/layout/page-transition";
import { Container } from "@/components/ui/container";
import { EditorialImage } from "@/components/ui/editorial-image";
import { PageIntro } from "@/components/ui/page-intro";
import { demoContact } from "@/config/site";
import { images } from "@/content/images";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with ATELIER about architecture, interior design or renovation (fictional portfolio concept — the contact form is a demonstration).",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — ATELIER",
    url: "/contact",
    images: [{ url: images.studio.nightFacade.src.src, alt: images.studio.nightFacade.alt }],
  },
};

const details = [
  { icon: Mail, label: "Email", value: demoContact.email },
  { icon: Phone, label: "Phone", value: demoContact.phone },
  { icon: MapPin, label: "Studio", value: demoContact.addressLines.join(", ") },
  { icon: Clock, label: "Hours", value: demoContact.hours },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <PageIntro
        label="Contact"
        title={
          <>
            Begin a <em>conversation</em>
          </>
        }
        intro={
          <p>
            Whether you have a site, a brief or simply an idea, we would be glad to hear about
            it. Share a few details below and tell us how we can help.
          </p>
        }
      />

      <Container className="grid gap-16 pb-24 lg:grid-cols-12 lg:gap-8 lg:pb-40">
        <aside aria-labelledby="details-title" className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
              <h2 id="details-title" className="eyebrow text-ink">
                Studio details
              </h2>
              <span className="eyebrow border border-bronze/60 px-2 py-1 text-[0.625rem] text-bronze">
                Demo data
              </span>
            </div>
            <dl>
              {details.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="grid grid-cols-[1.5rem_5rem_1fr] items-baseline gap-3 border-b border-line py-4 text-sm"
                >
                  <Icon aria-hidden strokeWidth={1.25} className="size-4 translate-y-0.5 text-bronze" />
                  <dt className="text-muted">{label}</dt>
                  <dd className="break-words">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-xs leading-relaxed text-muted">
              These details are fictional and for demonstration only — they use reserved example
              values and do not reach a real studio.
            </p>
            <EditorialImage
              image={images.studio.brick}
              aspect="4/3"
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="mt-12 hidden lg:block"
            />
          </div>
        </aside>

        <section aria-labelledby="form-title" className="lg:col-span-7 lg:col-start-6">
          <h2 id="form-title" className="font-serif text-4xl font-light">
            Project enquiry
          </h2>
          <p className="mt-3 mb-12 text-sm text-muted">
            Demonstration form — validated in your browser, never transmitted.
          </p>
          <Suspense fallback={<ContactForm />}>
            <ContactFormWithParams />
          </Suspense>
        </section>
      </Container>
    </PageTransition>
  );
}
