import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

/** Card linking to one group of experience. `meta` is a short line such as "6 assignments · 2009 to 2023". */
export default function WorkstreamCard({ to, params, title, summary, meta }) {
  return (
    <Link
      to={to}
      params={params}
      className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 text-card-foreground transition hover:border-brand hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-xl font-semibold leading-snug">{title}</h3>
        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition group-hover:text-brand-ink" aria-hidden="true" />
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{summary}</p>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-brand-ink">{meta}</p>
    </Link>
  );
}
