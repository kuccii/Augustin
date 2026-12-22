import { createFileRoute } from "@tanstack/react-router";
import { Download, Mail, MapPin } from "lucide-react";
import ContactForm from "@/components/site/ContactForm";
import Container from "@/components/site/Container";
import PageHeader from "@/components/site/PageHeader";
import { CONTACT_EMAIL, CV_URL, LOCATION } from "@/lib/cv-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_site/contact")({
  head: () => pageHead({ title: "Contact", path: "/contact", description: "Contact Augustin Kimonyo for consultancy, training, speaking or research collaboration." }),
  validateSearch: (search) => ({ topic: typeof search.topic === "string" ? search.topic.slice(0, 120) : undefined }),
  component: Contact,
});

function Contact() {
  const { topic } = Route.useSearch();
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let’s talk equality." intro="For consultancy, training, speaking or research collaboration, send a message below." />
      <Container className="grid gap-12 py-12 md:py-16 lg:grid-cols-[18rem_1fr]">
        <ul className="space-y-5 text-sm">
          <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 text-brand-ink" aria-hidden="true" /><a className="underline-offset-4 hover:underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
          <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 text-brand-ink" aria-hidden="true" />{LOCATION}</li>
          <li className="flex gap-3"><Download className="mt-0.5 h-4 w-4 text-brand-ink" aria-hidden="true" /><a className="underline-offset-4 hover:underline" href={CV_URL} target="_blank" rel="noreferrer">Download CV (PDF)</a></li>
        </ul>
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8"><ContactForm initialSubject={topic} /></div>
      </Container>
    </>
  );
}
