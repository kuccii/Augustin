import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Container from "@/components/site/Container";
import PageHeader from "@/components/site/PageHeader";
import ProjectCard from "@/components/site/ProjectCard";
import { Button } from "@/components/ui/button";
import { STREAM_ICONS } from "@/lib/icons";
import { pageHead } from "@/lib/seo";
import { allWorkstreams, consultancyCount, trainingCount, yearSpan } from "@/lib/work";

export const Route = createFileRoute("/_site/experience/")({
  head: () => pageHead({
    title: "Work", path: "/experience",
    description: "Consultancy work of Augustin Kimonyo grouped by kind: policy, strategy, audits, evaluation and research.",
  }),
  component: Experience,
});

function Experience() {
  const streams = allWorkstreams();
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? streams : streams.filter((s) => s.slug === filter);
  const count = shown.reduce((n, s) => n + s.projects.length, 0);
  const all = streams.flatMap((s) => s.projects);

  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Work, grouped by what it delivers"
        intro={`${consultancyCount()} consultancy assignments from ${yearSpan(all)}, plus ${trainingCount()} selected training engagements.`}
      />
      <Container className="py-12 md:py-16">
        <div role="group" aria-label="Filter by area of work" className="mb-12 flex flex-wrap gap-2">
          {[{ slug: "all", title: "All" }, ...streams].map((s) => (
            <Button key={s.slug} type="button" size="sm" variant={filter === s.slug ? "default" : "outline"} aria-pressed={filter === s.slug} onClick={() => setFilter(s.slug)} className="rounded-full">
              {s.title}
            </Button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">Showing {count} assignments</p>

        <div className="space-y-20">
          {shown.map((s) => {
            const Icon = STREAM_ICONS[s.slug];
            return (
              <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-h`} className="scroll-mt-24">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand-ink"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                    <div>
                      <h2 id={`${s.slug}-h`} className="font-display text-2xl font-extrabold md:text-3xl">{s.title}</h2>
                      <p className="mt-1 max-w-2xl text-muted-foreground">{s.summary}</p>
                    </div>
                  </div>
                  <Link to="/experience/$group" params={{ group: s.slug }} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink underline-offset-4 hover:underline">
                    {s.projects.length} assignments · {yearSpan(s.projects)} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {s.projects.map((p) => <ProjectCard key={p.year + p.title} {...p} />)}
                </ul>
              </section>
            );
          })}
        </div>

        <aside className="mt-20 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-secondary p-8">
          <div>
            <h2 className="font-display text-xl font-bold">Training and facilitation</h2>
            <p className="mt-1 text-muted-foreground">Workshops and training of trainers, listed by theme.</p>
          </div>
          <Button asChild className="rounded-full"><Link to="/training">See training <ArrowRight className="h-4 w-4" /></Link></Button>
        </aside>
      </Container>
    </>
  );
}
