import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Download, MapPin } from "lucide-react";
import Chip from "@/components/site/Chip";
import Container from "@/components/site/Container";
import Section from "@/components/site/Section";
import WorkstreamCard from "@/components/site/WorkstreamCard";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import {
  CONTACT_EMAIL, CV_URL, TESTIMONIALS, FEATURED, LANGUAGES, LOCATION, PARTNERS, SITE_NAME, SITE_TITLE, SKILL_TAGS, STATS,
} from "@/lib/cv-data";
import { STREAM_ICONS, STREAM_IMAGES } from "@/lib/icons";
import { pageHead } from "@/lib/seo";
import { allWorkstreams, projectId, trainingCount, yearSpan } from "@/lib/work";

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
    ...pageHead({ description: DESCRIPTION, path: "" }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd) }],
  }),
  component: Home,
});

function Home() {
  const streams = allWorkstreams();

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-invert text-invert-foreground">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
        <Container className="relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-invert-muted">
              <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />{LOCATION} · Working across {STATS[1].value} countries
            </p>
            <h1 id="hero-heading" className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">
              Turning gender policy into <span className="text-brand">practice.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-invert-muted md:text-xl">
              {SITE_NAME} is a gender and social inclusion expert and Master Trainer. I help governments, development partners and companies design policies, strategies and training that make men allies for equality.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="h-12 rounded-full bg-brand px-8 text-base text-brand-foreground hover:bg-brand/90">
                <Link to="/contact">Work with me <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 rounded-full border-white/25 bg-transparent px-7 text-base text-invert-foreground hover:bg-white/10 hover:text-invert-foreground">
                <Link to="/experience">See my work</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl">
              <Image src={FEATURED[0].img} fallbackSrc="/images/hero.svg" alt="" className="aspect-[4/3] w-full" />
            </div>
          </div>
        </Container>
      </section>

      {/* Credibility strip */}
      <section aria-label="Worked with" className="border-b border-border">
        <Container className="flex flex-wrap items-center gap-x-8 gap-y-3 py-6 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">Worked with</span>
          {PARTNERS.slice(0, 8).map((p) => <span key={p}>{p}</span>)}
        </Container>
      </section>

      <Container className="space-y-24 py-20 md:space-y-32 md:py-28">
        {/* Services */}
        <Section
          id="work"
          title="How I can help"
          intro="Six areas of work. Open any of them to see the assignments behind it."
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {streams.map((s) => (
              <WorkstreamCard
                key={s.slug}
                icon={STREAM_ICONS[s.slug]}
                image={STREAM_IMAGES[s.slug]}
                to="/experience/$group"
                params={{ group: s.slug }}
                title={s.title}
                summary={s.summary}
                meta={`${s.projects.length} assignments · ${yearSpan(s.projects)}`}
              />
            ))}
            <WorkstreamCard
              icon={STREAM_ICONS.training}
              image={STREAM_IMAGES.training}
              to="/training"
              title="Training and facilitation"
              summary="Training of trainers and workshops on engaging men, SGBV prevention, GALS and gender responsive budgeting."
              meta={`${trainingCount()} selected engagements`}
            />
          </div>
        </Section>

        {/* Case studies */}
        <Section id="selected" title="Selected work" intro="Recent and defining assignments.">
          <div className="grid gap-8 md:grid-cols-3">
            {FEATURED.map((f) => (
              <Link key={f.title} to="/experience/$group" params={{ group: f.slug }} hash={projectId(f.title)} className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground transition hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <div className="overflow-hidden bg-brand-soft">
                  <Image src={f.img} fallbackSrc={f.imgFallback} alt="" className="aspect-[4/3] w-full transition duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Topics">
                    {f.tags.map((t) => <li key={t}><Chip className="px-2.5 py-0.5 text-xs">{t}</Chip></li>)}
                  </ul>
                  <h3 className="mt-4 font-display text-xl font-bold leading-snug">{f.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{f.meta}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink">View this assignment <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </div>
              </Link>
            ))}
          </div>
        </Section>
      </Container>

      {/* Impact band */}
      <section aria-label="Key figures" className="bg-brand text-brand-foreground">
        <Container>
          <dl className="grid grid-cols-2 gap-y-8 py-14 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-5xl font-extrabold md:text-6xl">{s.value}</dd>
                <dt className="mt-2 max-w-[12rem] text-sm opacity-80">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container className="space-y-24 py-20 md:py-28">
        {TESTIMONIALS.length > 0 && (
          <Section id="testimonials" title="What partners say">
            <div className="grid gap-6 md:grid-cols-2">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="rounded-3xl border border-border bg-card p-8">
                  <blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote>
                  <figcaption className="mt-5 text-sm text-muted-foreground"><span className="font-semibold text-foreground">{t.name}</span>, {t.role}, {t.org}</figcaption>
                </figure>
              ))}
            </div>
          </Section>
        )}

        <Section id="expertise" title="Core expertise">
          <ul className="flex flex-wrap gap-2.5">
            {SKILL_TAGS.map((t) => <li key={t}><Chip className="px-4 py-1.5">{t}</Chip></li>)}
          </ul>
        </Section>

        <section aria-labelledby="cta-heading" className="rounded-[2rem] bg-invert px-6 py-14 text-center text-invert-foreground md:px-14 md:py-20">
          <h2 id="cta-heading" className="mx-auto max-w-2xl font-display text-4xl font-extrabold leading-tight md:text-5xl">Let’s talk equality.</h2>
          <p className="mx-auto mt-4 max-w-xl text-invert-muted">Consultancy, training, speaking or research collaboration: send a message and I will reply as soon as I can.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="h-12 rounded-full bg-brand px-8 text-base text-brand-foreground hover:bg-brand/90"><Link to="/contact">Contact me <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild variant="outline" size="lg" className="h-12 rounded-full border-white/25 bg-transparent px-7 text-base text-invert-foreground hover:bg-white/10 hover:text-invert-foreground"><a href={CV_URL} target="_blank" rel="noreferrer"><Download className="h-4 w-4" />Download CV</a></Button>
          </div>
        </section>
      </Container>
    </>
  );
}
