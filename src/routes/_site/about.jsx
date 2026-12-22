import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import Chip from "@/components/site/Chip";
import Container from "@/components/site/Container";
import PageHeader from "@/components/site/PageHeader";
import Section from "@/components/site/Section";
import { Image } from "@/components/ui/image";
import { CERTS, COUNTRIES, EDUCATION, FEATURED, LANGUAGES, LOCATION, MEMBERSHIPS, SKILL_TAGS, SUMMARY } from "@/lib/cv-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/about")({
  head: () => pageHead({
    title: "About", path: "/about",
    description: "About Augustin Kimonyo, gender and social inclusion expert and Master Trainer in Kigali, Rwanda: approach, education, languages and countries of work.",
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Bridging rigorous policy design and ground-level implementation"
        intro="Championing men as allies for gender equality and lasting social inclusion."
      />
      <Container className="space-y-20 py-14 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl bg-brand-soft">
            <Image src={FEATURED[1].img} fallbackSrc="/images/hero.svg" alt="" className="aspect-[4/3] w-full" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-extrabold md:text-4xl">Who I am</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{SUMMARY}</p>
            <p className="mt-5 text-sm text-muted-foreground">Based in {LOCATION}</p>
          </div>
        </div>

        <Section id="expertise" title="Areas of expertise">
          <ul className="flex flex-wrap gap-2.5">{SKILL_TAGS.map((t) => <li key={t}><Chip className="px-4 py-1.5">{t}</Chip></li>)}</ul>
        </Section>

        <Section id="education" title="Education and certification">
          <ul className="grid gap-4 md:grid-cols-2">
            {[...EDUCATION.map(([y, d, s]) => [y, d, s]), ...CERTS.map(([y, t]) => [y, t, ""])].map(([y, d, s]) => (
              <li key={d} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-ink"><GraduationCap className="h-5 w-5" aria-hidden="true" /></span>
                <div><p className="font-semibold leading-snug">{d}</p>{s && <p className="mt-1 text-sm text-muted-foreground">{s}</p>}<p className="mt-1 text-xs tabular-nums text-muted-foreground">{y}</p></div>
              </li>
            ))}
          </ul>
        </Section>

        <div className="grid gap-12 md:grid-cols-2">
          <Section id="languages" title="Languages">
            <ul className="grid gap-3 sm:grid-cols-2">
              {LANGUAGES.map(([l, v]) => <li key={l} className="rounded-2xl bg-secondary px-5 py-4"><p className="font-semibold">{l}</p><p className="text-sm text-muted-foreground">{v}</p></li>)}
            </ul>
          </Section>
          <Section id="memberships" title="Memberships">
            <ul className="space-y-3 text-muted-foreground">{MEMBERSHIPS.map((m) => <li key={m} className="rounded-2xl bg-secondary px-5 py-4">{m}</li>)}</ul>
          </Section>
        </div>

        <Section id="countries" title="Countries of work" intro="Across Africa, Asia, Europe and North America.">
          <ul className="flex flex-wrap gap-2">{COUNTRIES.map((c) => <li key={c}><Chip className="text-xs">{c}</Chip></li>)}</ul>
        </Section>
      </Container>
    </>
  );
}
