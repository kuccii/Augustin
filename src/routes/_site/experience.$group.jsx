import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Chip from "@/components/site/Chip";
import Container from "@/components/site/Container";
import PageHeader from "@/components/site/PageHeader";
import ProjectCard from "@/components/site/ProjectCard";
import Section from "@/components/site/Section";
import WorkstreamCard from "@/components/site/WorkstreamCard";
import { Button } from "@/components/ui/button";
import { STREAM_ICONS, STREAM_IMAGES } from "@/lib/icons";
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
    return s ? pageHead({ title: s.title, description: s.summary, path: `/experience/${s.slug}` }) : {};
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
        crumbs={[{ label: "Work", to: "/experience" }, { label: stream.title }]}
        icon={STREAM_ICONS[slug]}
        image={STREAM_IMAGES[slug]}
        title={stream.title}
        intro={stream.summary}
      >
        <p className="text-sm text-invert-muted">{stream.projects.length} assignments · {yearSpan(stream.projects)}</p>
      </PageHeader>
      <Container className="space-y-16 py-12 md:py-16">
        <Section id="assignments" title="Assignments">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stream.projects.map((p) => <ProjectCard key={p.year + p.title} {...p} />)}
          </ul>
        </Section>

        <Section id="clients" title="Clients and partners">
          <ul className="flex flex-wrap gap-2.5">{clients.map((c) => <li key={c}><Chip className="px-4 py-1.5">{c}</Chip></li>)}</ul>
        </Section>

        <Section id="more" title="More work">
          <div className="grid gap-6 sm:grid-cols-2">
            {others.map((s) => (
              <WorkstreamCard key={s.slug} icon={STREAM_ICONS[s.slug]} image={STREAM_IMAGES[s.slug]} to="/experience/$group" params={{ group: s.slug }} title={s.title} summary={s.summary} meta={`${s.projects.length} assignments · ${yearSpan(s.projects)}`} />
            ))}
          </div>
        </Section>

        <aside className="rounded-3xl bg-invert p-8 text-invert-foreground md:p-12">
          <h2 className="font-display text-2xl font-extrabold md:text-3xl">Need similar work done?</h2>
          <Button asChild className="mt-5 rounded-full bg-brand text-brand-foreground hover:bg-brand/90"><Link to="/contact" search={{ topic: stream.title }}>Discuss this work <ArrowRight className="h-4 w-4" /></Link></Button>
        </aside>
      </Container>
    </>
  );
}
