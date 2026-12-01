import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function Introduction() {
  return (
    <section id="introduction" aria-label="Introduction" className="py-24 lg:py-40">
      <Container className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-2">
          <p className="eyebrow text-muted">
            <span className="text-bronze">01</span> — Studio
          </p>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-9">
          <p className="text-display-sm font-serif font-light text-balance indent-[12%] sm:text-[clamp(1.75rem,1.2rem+1.9vw,3.25rem)] sm:leading-[1.15]">
            We believe good buildings are quiet. They frame the landscape, hold the light and
            age with grace. From private houses to hotels and workplaces, we design places that
            feel inevitable — clear in plan, honest in material and generous to those who use
            them.
          </p>
          <div className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
            <p className="text-sm leading-relaxed text-muted">
              A multidisciplinary practice working across architecture, interiors and
              renovation, from the first site visit to the final detail.
            </p>
            <p className="text-sm leading-relaxed text-muted">
              Each commission is led personally by a studio principal and developed with a
              small, dedicated team.
            </p>
            <div className="sm:col-span-2 lg:col-span-1 lg:justify-self-end">
              <ArrowLink href="/studio">About the studio</ArrowLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
