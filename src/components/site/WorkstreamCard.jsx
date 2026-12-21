import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

/** Card linking to one area of work. `meta` is a short line such as "6 assignments · 2009 to 2023". */
export default function WorkstreamCard({ to, params, title, summary, meta, icon: Icon }) {
  return (
    <Link
      to={to}
      params={params}
      className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 text-card-foreground transition hover:-translate-y-0.5 hover:border-brand hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="flex items-start justify-between gap-4">
        {Icon && <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand-ink transition group-hover:bg-brand group-hover:text-brand-foreground"><Icon className="h-6 w-6" aria-hidden="true" /></span>}
        <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition group-hover:text-brand-ink" aria-hidden="true" />
      </div>
      <h3 className="mt-5 font-display text-xl font-bold leading-snug">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{summary}</p>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-brand-ink">{meta}</p>
    </Link>
  );
}
