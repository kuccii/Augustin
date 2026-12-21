import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Chip from "@/components/site/Chip";
import Container from "@/components/site/Container";
import PageHeader from "@/components/site/PageHeader";
import ProjectRow from "@/components/site/ProjectRow";
import Section from "@/components/site/Section";
import WorkstreamCard from "@/components/site/WorkstreamCard";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";
import { allWorkstreams, clientsOf, getWorkstream, yearSpan } from "@/lib/work";

export const Route = createFileRoute("/_site/experience/$group")({
  loader: ({ params }) => {
    const stream = getWorkstream(params.group);
    if (!stream) throw notFound();
    return { slug: stream.slug };
  },
  head: ({ loaderData }) => {
    const s = loaderData && getWorkstream(loaderData.slug);
    return s ? pageHead({ title: s.title, description: s.summary }) : {};
  },
  component: Group,
});

function Group() {
  const { slug } = Route.useLoaderData();
  const stream = getWorkstream(slug);
  const streams = allWorkstreams();
  const i = streams.findIndex((s) => s.slug === slug);
  const others = [streams[(i + streams.length - 1) % streams.length], streams[(i + 1) % streams.length]];
  const clients = clientsOf(stream.projects);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Experience", to: "/experience" }, { label: stream.title }]}
        eyebrow="Area of work"
        title={stream.title}
        intro={stream.summary}
      />
      <Container className="space-y-16 py-12 md:py-16">
        <dl className="grid grid-cols-3 gap-6 border-b border-border pb-8">
          <div><dt className="text-sm text-muted-foreground">Assignments</dt><dd className="font-display text-3xl font-semibold text-brand-ink">{stream.projects.length}</dd></div>
          <div><dt className="text-sm text-muted-foreground">Period</dt><dd className="font-display text-3xl font-semibold text-brand-ink">{yearSpan(stream.projects)}</dd></div>
          <div><dt className="text-sm text-muted-foreground">Clients</dt><dd className="font-display text-3xl font-semibold text-brand-ink">{clients.length}</dd></div>
        </dl>

        <Section id="assignments" title="Assignments">
          <ul className="rounded-2xl border border-border bg-card px-6 py-2">
            {stream.projects.map((p) => <ProjectRow key={p.year + p.title} {...p} />)}
          </ul>
        </Section>

        <Section id="clients" title="Clients and partners">
          <ul className="flex flex-wrap gap-2">{clients.map((c) => <li key={c}><Chip>{c}</Chip></li>)}</ul>
        </Section>

        <Section id="more" title="More experience">
          <div className="grid gap-5 sm:grid-cols-2">
            {others.map((s) => (
              <WorkstreamCard key={s.slug} to="/experience/$group" params={{ group: s.slug }} title={s.title} summary={s.summary} meta={`${s.projects.length} assignments · ${yearSpan(s.projects)}`} />
            ))}
          </div>
        </Section>

        <aside className="rounded-2xl bg-secondary/60 p-8">
          <h2 className="font-display text-xl font-semibold">Need similar work done?</h2>
          <Button asChild className="mt-4 rounded-full"><Link to="/contact">Contact Augustin <ArrowRight className="h-4 w-4" /></Link></Button>
        </aside>
      </Container>
    </>
  );
}
