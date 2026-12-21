import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, Mail } from "lucide-react";
import Chip from "@/components/site/Chip";
import Container from "@/components/site/Container";
import Section from "@/components/site/Section";
import WorkstreamCard from "@/components/site/WorkstreamCard";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import {
  CERTS, CONTACT_EMAIL, CV_URL, EDUCATION, FEATURED, LANGUAGES, LOCATION, PARTNERS, SITE_NAME, SITE_TITLE,
  SKILL_TAGS, STATS, TAGLINE, TRAINING_GROUPS,
} from "@/lib/cv-data";
import { pageHead } from "@/lib/seo";
import { allWorkstreams, trainingCount, yearSpan } from "@/lib/work";

const DESCRIPTION =
  "Gender and social inclusion expert and Master Trainer based in Kigali: national policy, strategies, audits, evaluation, research and training across 25 countries.";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  jobTitle: SITE_TITLE,
  email: CONTACT_EMAIL,
  address: { "@type": "PostalAddress", addressLocality: "Kigali", addressCountry: "RW" },
  knowsLanguage: LANGUAGES.map(([name]) => name),
  knowsAbout: SKILL_TAGS,
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Cape Town" },
};

export const Route = createFileRoute("/_site/")({
  head: () => ({
    ...pageHead({ description: DESCRIPTION }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd) }],
  }),
  component: Home,
});

function Home() {
  const streams = allWorkstreams();
  const trainingYears = yearSpan(TRAINING_GROUPS.flatMap((g) => g.items.map(([year]) => ({ year }))));
  const masters = EDUCATION[0];
  const cert = CERTS[0];

  return (
    <>
      {/* Introduction, laid out like the top of a resume */}
      <section aria-labelledby="intro-heading" className="border-b border-border">
        <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_21rem] lg:gap-16">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-brand-ink">{SITE_TITLE}</p>
            <h1 id="intro-heading" className="font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">{SITE_NAME}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{TAGLINE}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="h-11 rounded-full px-7 text-base hover:bg-brand hover:text-brand-foreground">
                <Link to="/experience">View experience <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 rounded-full px-7 text-base">
                <a href={CV_URL} target="_blank" rel="noreferrer"><Download className="h-4 w-4" />Download CV</a>
              </Button>
              <Button asChild variant="link" size="lg" className="h-11 px-3 text-base">
                <Link to="/contact"><Mail className="h-4 w-4" />Get in touch</Link>
              </Button>
            </div>
          </div>

          <aside aria-label="At a glance" className="self-start rounded-2xl border border-border bg-card p-6 text-card-foreground">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">At a glance</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div><dt className="text-muted-foreground">Based in</dt><dd className="mt-0.5 font-medium">{LOCATION}</dd></div>
              <div><dt className="text-muted-foreground">Languages</dt><dd className="mt-0.5 font-medium">{LANGUAGES.map(([l]) => l).join(", ")}</dd></div>
              <div><dt className="text-muted-foreground">Education</dt><dd className="mt-0.5 font-medium">{masters[1]}, {masters[2]}</dd></div>
              <div><dt className="text-muted-foreground">Certified</dt><dd className="mt-0.5 font-medium">{cert[1].split(",")[0]}, Maastricht University</dd></div>
            </dl>
          </aside>
        </Container>
      </section>

      {/* Key numbers */}
      <section aria-label="Key figures" className="border-b border-border bg-secondary/40">
        <Container>
          <div className="grid grid-cols-2 divide-border md:grid-cols-4 md:divide-x">
            {STATS.map((s, i) => (
              <div key={s.label} className={`py-8 md:px-8 ${i === 0 ? "md:pl-0" : ""} ${i % 2 === 1 ? "pl-4 md:pl-8" : ""}`}>
                <p className="font-display text-4xl font-semibold text-brand-ink md:text-5xl">{s.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="space-y-20 pt-20 md:space-y-28 md:pt-28">
        {/* Grouped experience */}
        <Section
          id="work"
          title="Areas of work"
          intro="Experience is grouped by the kind of work. Open a group to see every assignment behind it, with client and role."
          action={<Button asChild variant="link" className="px-0"><Link to="/experience">All experience <ArrowRight className="h-4 w-4" /></Link></Button>}
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {streams.map((s) => (
              <WorkstreamCard
                key={s.slug}
                to="/experience/$group"
                params={{ group: s.slug }}
                title={s.title}
                summary={s.summary}
                meta={`${s.projects.length} assignments · ${yearSpan(s.projects)}`}
              />
            ))}
            <WorkstreamCard
              to="/training"
              title="Training and facilitation"
              summary="Training of trainers and workshops on engaging men, SGBV prevention, GALS and gender responsive budgeting, delivered across Africa and beyond."
              meta={`${trainingCount()} engagements listed · ${trainingYears}`}
            />
          </div>
        </Section>

        {/* Selected assignments */}
        <Section id="selected" title="Selected assignments" intro="Three recent or defining pieces of work.">
          <div className="grid gap-6 md:grid-cols-3">
            {FEATURED.map((f) => (
              <article key={f.title} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground">
                <div className="overflow-hidden bg-brand-soft">
                  <Image src={f.img} fallbackSrc={f.imgFallback} alt="" className="aspect-[4/3] w-full transition duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Topics">
                    {f.tags.map((t) => <li key={t}><Chip className="px-2.5 py-0.5 text-xs">{t}</Chip></li>)}
                  </ul>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug">{f.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{f.meta}</p>
                  <Link to="/experience/$group" params={{ group: f.slug }} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink underline-offset-4 hover:underline">
                    See related work <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* Expertise and clients */}
        <div className="grid gap-16 lg:grid-cols-2">
          <Section id="expertise" title="Core expertise">
            <ul className="flex flex-wrap gap-2">
              {SKILL_TAGS.map((t) => <li key={t}><Chip>{t}</Chip></li>)}
            </ul>
          </Section>
          <Section id="partners" title="Worked with">
            <p className="leading-relaxed text-muted-foreground">{PARTNERS.join(" · ")}</p>
          </Section>
        </div>

        {/* Closing call to action */}
        <section aria-labelledby="cta-heading" className="rounded-3xl bg-invert px-6 py-12 text-invert-foreground md:px-14 md:py-16">
          <h2 id="cta-heading" className="max-w-2xl font-display text-3xl font-semibold leading-tight md:text-4xl">Let’s talk equality.</h2>
          <p className="mt-4 max-w-xl text-invert-muted">For consultancy, training, speaking or research collaboration, send a message and I will reply as soon as I can.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="h-11 rounded-full bg-brand px-7 text-base text-brand-foreground hover:bg-brand/90">
              <Link to="/contact">Contact me <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm underline-offset-4 hover:underline">{CONTACT_EMAIL}</a>
          </div>
        </section>
      </Container>
    </>
  );
}
