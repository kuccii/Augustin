import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Container from "@/components/site/Container";
import PageHeader from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { STREAM_ICONS, STREAM_IMAGES } from "@/lib/icons";
import { pageHead } from "@/lib/seo";
import { allWorkstreams, consultancyCount, projectId, trainingCount, yearSpan } from "@/lib/work";

export const Route = createFileRoute("/_site/experience/")({
  head: () => pageHead({
    title: "Work",
    path: "/experience",
    description: "Consultancy work of Augustin Kimonyo grouped by kind: policy, strategy, audits, evaluation and research.",
  }),
  component: Experience,
});

function Experience() {
  const streams = allWorkstreams();
  const all = streams.flatMap((s) => s.projects);

  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Work, grouped by what it delivers"
        intro={`${consultancyCount()} consultancy assignments from ${yearSpan(all)}, plus ${trainingCount()} selected training engagements.`}
      />
      <Container className="space-y-20 py-16 md:space-y-28 md:py-24">
        {[...streams, null].map((s, i) => {
          const slug = s ? s.slug : "training";
          const Icon = STREAM_ICONS[slug];
          const title = s ? s.title : "Training and facilitation";
          const summary = s ? s.summary : "Training of trainers and workshops on engaging men, SGBV prevention, GALS and gender responsive budgeting.";
          return (
            <section key={slug} id={slug} aria-labelledby={`${slug}-h`} className="scroll-mt-24 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={`overflow-hidden rounded-[2rem] bg-invert shadow-xl ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={STREAM_IMAGES[slug]} alt="" className="aspect-[4/3] w-full" />
              </div>
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-ink"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                <h2 id={`${slug}-h`} className="mt-5 font-display text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{summary}</p>
                {s ? (
                  <>
                    <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-brand-ink">Recent assignments</p>
                    <ul className="mt-3 space-y-2">
                      {[...s.projects].slice(0, 3).map((p) => (
                        <li key={p.title}>
                          <Link to="/experience/$group" params={{ group: s.slug }} hash={projectId(p.title)} className="underline-offset-4 hover:text-brand-ink hover:underline">{p.title}</Link>
                          <span className="text-sm text-muted-foreground"> · {p.client}</span>
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="mt-7 rounded-full"><Link to="/experience/$group" params={{ group: s.slug }}>All {s.projects.length} assignments <ArrowRight className="h-4 w-4" /></Link></Button>
                  </>
                ) : (
                  <Button asChild className="mt-7 rounded-full"><Link to="/training">See all training <ArrowRight className="h-4 w-4" /></Link></Button>
                )}
              </div>
            </section>
          );
        })}
      </Container>
    </>
  );
}
