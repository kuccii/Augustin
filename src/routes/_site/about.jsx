import { createFileRoute } from "@tanstack/react-router";
import Chip from "@/components/site/Chip";
import Container from "@/components/site/Container";
import PageHeader from "@/components/site/PageHeader";
import ProjectRow from "@/components/site/ProjectRow";
import Section from "@/components/site/Section";
import {
  CERTS, COUNTRIES, EDUCATION, LANGUAGES, LOCATION, MEMBERSHIPS, PARTNERS, SKILL_TAGS, STATS, SUMMARY,
} from "@/lib/cv-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/about")({
  head: () => pageHead({
    title: "About",
    description: "Background, education, certification and languages of Augustin Kimonyo, gender and social inclusion expert and Master Trainer in Kigali, Rwanda.",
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
      <Container className="grid gap-16 py-14 md:py-20 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-16">
          <Section id="profile" title="Profile">
            <p className="max-w-3xl text-lg leading-relaxed">{SUMMARY}</p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-y border-border py-6 md:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl font-semibold text-brand-ink">{s.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="expertise" title="Areas of expertise">
            <ul className="flex flex-wrap gap-2">
              {SKILL_TAGS.map((t) => <li key={t}><Chip>{t}</Chip></li>)}
            </ul>
          </Section>

          <Section id="education" title="Education">
            <ul>{EDUCATION.map(([year, degree, school]) => <ProjectRow key={degree} year={year} title={degree} client={school} />)}</ul>
          </Section>

          <Section id="certifications" title="Certifications">
            <ul>{CERTS.map(([year, text]) => <ProjectRow key={text} year={year} title={text} />)}</ul>
          </Section>
        </div>

        <aside className="space-y-10 self-start rounded-2xl border border-border bg-card p-6 text-card-foreground lg:sticky lg:top-24">
          <section aria-labelledby="lang-heading">
            <h2 id="lang-heading" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Languages</h2>
            <ul className="mt-3 divide-y divide-border text-sm">
              {LANGUAGES.map(([lang, level]) => (
                <li key={lang} className="flex justify-between gap-4 py-2"><span className="font-medium">{lang}</span><span className="text-muted-foreground">{level}</span></li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="member-heading">
            <h2 id="member-heading" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Memberships</h2>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed">
              {MEMBERSHIPS.map((m) => <li key={m}>{m}</li>)}
            </ul>
          </section>
          <section aria-labelledby="base-heading">
            <h2 id="base-heading" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Based in</h2>
            <p className="mt-3 text-sm font-medium">{LOCATION}</p>
          </section>
        </aside>
      </Container>

      <Container className="space-y-16 pb-4">
        <Section id="countries" title="Countries of work experience" intro={`${COUNTRIES.length} countries across Africa, Asia, Europe and North America.`}>
          <ul className="flex flex-wrap gap-2">
            {COUNTRIES.map((c) => <li key={c}><Chip className="text-xs">{c}</Chip></li>)}
          </ul>
        </Section>
        <Section id="partners" title="Selected partners">
          <p className="max-w-3xl leading-relaxed text-muted-foreground">{PARTNERS.join(" · ")}</p>
        </Section>
      </Container>
    </>
  );
}
