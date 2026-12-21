import { createFileRoute } from "@tanstack/react-router";
import { Download, Printer } from "lucide-react";
import Container from "@/components/site/Container";
import PageHeader from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import {
  CERTS, CONTACT_EMAIL, COUNTRIES, CV_URL, EDUCATION, LANGUAGES, LOCATION, MEMBERSHIPS, SITE_NAME, SITE_TITLE,
  SUMMARY, TRAINING_GROUPS,
} from "@/lib/cv-data";
import { pageHead } from "@/lib/seo";
import { allWorkstreams } from "@/lib/work";

export const Route = createFileRoute("/_site/resume")({
  head: () => pageHead({ title: "Resume", description: "Printable resume of Augustin Kimonyo with grouped consultancy experience, training, education and certifications." }),
  component: Resume,
});

function H({ children }) {
  return <h2 className="mb-3 mt-8 border-b border-border pb-1 font-display text-lg font-semibold uppercase tracking-wide print:mt-5">{children}</h2>;
}

function Row({ year, children, sub }) {
  return (
    <li className="grid gap-x-4 py-1.5 text-sm sm:grid-cols-[6.5rem_1fr] print:break-inside-avoid">
      <span className="tabular-nums text-muted-foreground">{year}</span>
      <span>{children}{sub && <span className="block text-muted-foreground">{sub}</span>}</span>
    </li>
  );
}

function Resume() {
  return (
    <>
      <PageHeader eyebrow="Resume" title="Resume" intro="A compact, printable version of the full experience.">
        <Button type="button" onClick={() => window.print()} className="rounded-full"><Printer className="h-4 w-4" />Print</Button>
        <Button asChild variant="outline" className="rounded-full"><a href={CV_URL} target="_blank" rel="noreferrer"><Download className="h-4 w-4" />Download PDF</a></Button>
      </PageHeader>
      <Container className="py-10 md:py-14">
        <article className="mx-auto max-w-3xl">
          <header>
            <h1 className="font-display text-3xl font-semibold">{SITE_NAME}</h1>
            <p className="text-muted-foreground">{SITE_TITLE}</p>
            <p className="mt-1 text-sm">{LOCATION} · {CONTACT_EMAIL}</p>
          </header>

          <H>Profile</H>
          <p className="text-sm leading-relaxed">{SUMMARY}</p>

          <H>Consultancy experience</H>
          {allWorkstreams().map((s) => (
            <section key={s.slug} className="mb-4">
              <h3 className="mt-3 text-sm font-semibold text-brand-ink">{s.title}</h3>
              <ul>{s.projects.map((p) => <Row key={p.year + p.title} year={p.year} sub={[p.client, p.role].filter(Boolean).join(" · ")}>{p.title}</Row>)}</ul>
            </section>
          ))}

          <H>Training</H>
          {TRAINING_GROUPS.map((g) => (
            <section key={g.slug} className="mb-4">
              <h3 className="mt-3 text-sm font-semibold text-brand-ink">{g.title}</h3>
              <ul>{g.items.map(([y, t, o]) => <Row key={y + t} year={y} sub={o}>{t}</Row>)}</ul>
            </section>
          ))}

          <H>Education</H>
          <ul>{EDUCATION.map(([y, d, s]) => <Row key={d} year={y} sub={s}>{d}</Row>)}</ul>

          <H>Certifications</H>
          <ul>{CERTS.map(([y, t]) => <Row key={t} year={y}>{t}</Row>)}</ul>

          <H>Languages</H>
          <p className="text-sm">{LANGUAGES.map(([l, v]) => `${l} (${v})`).join(", ")}</p>

          <H>Memberships</H>
          <ul className="list-disc space-y-1 pl-5 text-sm">{MEMBERSHIPS.map((m) => <li key={m}>{m}</li>)}</ul>

          <H>Countries of work</H>
          <p className="text-sm">{COUNTRIES.join(", ")}</p>
        </article>
      </Container>
    </>
  );
}
