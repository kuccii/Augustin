import { createFileRoute } from "@tanstack/react-router";
import { Award } from "lucide-react";
import Chip from "@/components/site/Chip";
import Container from "@/components/site/Container";
import PageHeader from "@/components/site/PageHeader";
import ProjectCard from "@/components/site/ProjectCard";
import Section from "@/components/site/Section";
import { CERTS, PARTNERS, TRAINING_GROUPS } from "@/lib/cv-data";
import { STREAM_ICONS, STREAM_IMAGES } from "@/lib/icons";
import { pageHead } from "@/lib/seo";
import { trainingCount } from "@/lib/work";

export const Route = createFileRoute("/_site/training")({
  head: () => pageHead({
    title: "Training", path: "/training",
    description: "Training of trainers and workshops on engaging men, SGBV prevention, GALS and gender responsive budgeting led by Augustin Kimonyo.",
  }),
  component: Training,
});

function Training() {
  return (
    <>
      <PageHeader
        eyebrow="Training"
        title="Training and facilitation"
        icon={STREAM_ICONS.training}
        image={STREAM_IMAGES.training}
        intro={`${trainingCount()} selected engagements across four themes, delivered as a certified Master Trainer.`}
      >
        {TRAINING_GROUPS.map((g) => (
          <a key={g.slug} href={`#${g.slug}`} className="rounded-full border border-white/20 px-4 py-1.5 text-sm hover:bg-white/10">{g.title}</a>
        ))}
      </PageHeader>
      <Container className="space-y-16 py-12 md:py-16">
        {TRAINING_GROUPS.map((g) => (
          <Section key={g.slug} id={g.slug} title={g.title}>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map(([year, title, org]) => <ProjectCard key={year + title} year={year} title={title} client={org} />)}
            </ul>
          </Section>
        ))}
        <Section id="certifications" title="Certified">
          <ul className="grid gap-4 sm:grid-cols-2">
            {CERTS.map(([year, text]) => (
              <li key={text} className="flex items-start gap-4 rounded-2xl bg-secondary p-5">
                <Award className="mt-0.5 h-6 w-6 shrink-0 text-brand-ink" aria-hidden="true" />
                <div><p className="font-semibold leading-snug">{text}</p><p className="mt-1 text-sm text-muted-foreground">{year}</p></div>
              </li>
            ))}
          </ul>
        </Section>
        <Section id="partners" title="Partners">
          <ul className="flex flex-wrap gap-2.5">{PARTNERS.map((p) => <li key={p}><Chip className="px-4 py-1.5">{p}</Chip></li>)}</ul>
        </Section>
      </Container>
    </>
  );
}
