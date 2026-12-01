import type { Metadata } from "next";

import { ContactCta } from "@/components/home/contact-cta";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { Introduction } from "@/components/home/introduction";
import { MaterialStudies } from "@/components/home/material-studies";
import { Philosophy } from "@/components/home/philosophy";
import { ServicesOverview } from "@/components/home/services-overview";
import { PageTransition } from "@/components/layout/page-transition";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <Introduction />
      <FeaturedProjects />
      <Philosophy />
      <MaterialStudies />
      <ServicesOverview />
      <ContactCta />
    </PageTransition>
  );
}
