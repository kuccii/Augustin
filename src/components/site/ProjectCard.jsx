import { projectId } from "@/lib/work";

/** One assignment shown as a card: year badge, title, then client and role. Linkable as #id. */
export default function ProjectCard({ year, title, client, role }) {
  return (
    <li id={projectId(title)} className="flex scroll-mt-24 flex-col rounded-2xl border border-border bg-card p-5 text-card-foreground transition hover:border-brand/60 hover:shadow-sm target:border-brand target:ring-2 target:ring-brand/40">
      <span className="w-fit rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold tabular-nums text-brand-ink">{year}</span>
      <h3 className="mt-3 font-semibold leading-snug">{title}</h3>
      <p className="mt-auto pt-3 text-sm text-muted-foreground">
        {client}
        {role ? <><span aria-hidden="true"> · </span><span className="sr-only">, </span>{role}</> : null}
      </p>
    </li>
  );
}
