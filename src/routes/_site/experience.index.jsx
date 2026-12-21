import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Container from "@/components/site/Container";
import PageHeader from "@/components/site/PageHeader";
import ProjectRow from "@/components/site/ProjectRow";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";
import { allWorkstreams, consultancyCount, trainingCount, yearSpan } from "@/lib/work";

export const Route = createFileRoute("/_site/experience/")({
  head: () => pageHead({
    title: "Experience",
    description: "Consultancy experience of Augustin Kimonyo grouped by kind of work: policy, strategy, audits, evaluation and research.",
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
        eyebrow="Experience"
        title="Selected experience, grouped by kind of work"
        intro={`${consultancyCount()} consultancy assignments from ${yearSpan(all)}, plus ${trainingCount()} training engagements.`}
      />
      <Container className="py-12 md:py-16">
        <div role="group" aria-label="Filter by area of work" className="mb-10 flex flex-wrap gap-2">
          {[{ slug: "all", title: "All" }, ...streams].map((s) => (
            <Button
              key={s.slug}
              type="button"
              size="sm"
              variant={filter === s.slug ? "default" : "outline"}
              aria-pressed={filter === s.slug}
              onClick={() => setFilter(s.slug)}
              className="rounded-full"
            >
              {s.title}
            </Button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">Showing {count} assignments</p>

        <div className="space-y-14">
          {shown.map((s) => (
            <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-h`} className="scroll-mt-24 grid gap-6 lg:grid-cols-[18rem_1fr] lg:gap-12">
              <div>
                <h2 id={`${s.slug}-h`} className="font-display text-2xl font-semibold">{s.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{s.projects.length} assignments · {yearSpan(s.projects)}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                <Link to="/experience/$group" params={{ group: s.slug }} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink underline-offset-4 hover:underline">
                  View details <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <ul className="rounded-2xl border border-border bg-card px-6 py-2">
                {s.projects.map((p) => <ProjectRow key={p.year + p.title} {...p} />)}
              </ul>
            </section>
          ))}
        </div>

        <aside className="mt-16 rounded-2xl bg-secondary/60 p-8">
          <h2 className="font-display text-xl font-semibold">Training and facilitation</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">Workshops and training of trainers are listed separately, by theme.</p>
          <Button asChild variant="link" className="mt-2 px-0"><Link to="/training">See training <ArrowRight className="h-4 w-4" /></Link></Button>
        </aside>
      </Container>
    </>
  );
}
