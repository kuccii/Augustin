import { createFileRoute } from "@tanstack/react-router";
import Chip from "@/components/site/Chip";
import Container from "@/components/site/Container";
import PageHeader from "@/components/site/PageHeader";
import ProjectRow from "@/components/site/ProjectRow";
import Section from "@/components/site/Section";
import { CERTS, PARTNERS, TRAINING_GROUPS } from "@/lib/cv-data";
import { pageHead } from "@/lib/seo";
import { trainingCount } from "@/lib/work";

export const Route = createFileRoute("/_site/training")({
  head: () => pageHead({
    title: "Training",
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
        intro={`${trainingCount()} engagements across four themes, delivered as a certified Master Trainer.`}
      >
        {TRAINING_GROUPS.map((g) => (
          <a key={g.slug} href={`#${g.slug}`} className="rounded-full border border-border bg-card px-3 py-1 text-sm hover:border-brand">{g.title}</a>
        ))}
      </PageHeader>
      <Container className="space-y-14 py-12 md:py-16">
        {TRAINING_GROUPS.map((g) => (
          <Section key={g.slug} id={g.slug} title={g.title}>
            <ul className="rounded-2xl border border-border bg-card px-6 py-2">
              {g.items.map(([year, title, org]) => <ProjectRow key={year + title} year={year} title={title} client={org} />)}
            </ul>
          </Section>
        ))}
        <Section id="certifications" title="Certifications">
          <ul className="rounded-2xl border border-border bg-card px-6 py-2">
            {CERTS.map(([year, text]) => <ProjectRow key={text} year={year} title={text} />)}
          </ul>
        </Section>
        <Section id="partners" title="Partners">
          <ul className="flex flex-wrap gap-2">{PARTNERS.map((p) => <li key={p}><Chip>{p}</Chip></li>)}</ul>
        </Section>
      </Container>
    </>
  );
}
