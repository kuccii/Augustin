import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import Container from "@/components/site/Container";

/**
 * Title block at the top of every inner page.
 * `crumbs` is an optional list of { label, to } ending with the current page (no `to`).
 */
export default function PageHeader({ eyebrow, title, intro, crumbs, children }) {
  return (
    <div className="border-b border-border bg-secondary/40 print:hidden">
      <Container className="py-12 md:py-16">
        {crumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  {c.to ? <Link to={c.to} className="underline-offset-4 hover:text-foreground hover:underline">{c.label}</Link> : <span aria-current="page" className="text-foreground">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-brand-ink">{eyebrow}</p>}
        <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
        {children && <div className="mt-7 flex flex-wrap items-center gap-3">{children}</div>}
      </Container>
    </div>
  );
}
