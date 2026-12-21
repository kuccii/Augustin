/** One assignment shown as a card: year badge, title, then client and role. */
export default function ProjectCard({ year, title, client, role }) {
  return (
    <li className="flex flex-col rounded-2xl border border-border bg-card p-5 text-card-foreground transition hover:border-brand/60 hover:shadow-sm">
      <span className="w-fit rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold tabular-nums text-brand-ink">{year}</span>
      <h3 className="mt-3 font-semibold leading-snug">{title}</h3>
      <p className="mt-auto pt-3 text-sm text-muted-foreground">
        {client}
        {role ? <><span aria-hidden="true"> · </span><span className="sr-only">, </span>{role}</> : null}
      </p>
    </li>
  );
}
