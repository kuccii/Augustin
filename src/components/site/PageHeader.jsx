import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import Container from "@/components/site/Container";
import { Image } from "@/components/ui/image";

/**
 * Dark banner at the top of every inner page.
 * `crumbs` is an optional list of { label, to } ending with the current page (no `to`).
 * `icon` is an optional lucide component shown in a brand tile.
 */
export default function PageHeader({ eyebrow, title, intro, crumbs, icon: Icon, image, children }) {
  return (
    <div className="relative overflow-hidden bg-invert text-invert-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
      <Container className={`relative py-14 md:py-20 ${image ? "grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]" : ""}`}>
        <div>
        {crumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-invert-muted">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  {c.to ? <Link to={c.to} activeOptions={{ exact: true }} className="underline-offset-4 hover:text-invert-foreground hover:underline">{c.label}</Link> : <span aria-current="page" className="text-invert-foreground">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        {Icon && <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-brand-foreground"><Icon className="h-7 w-7" aria-hidden="true" /></span>}
        {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand">{eyebrow}</p>}
        <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-invert-muted md:text-xl">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
        </div>
        {image && (
          <div className="hidden overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl lg:block">
            <Image src={image} alt="" className="aspect-[4/3] w-full" />
          </div>
        )}
      </Container>
    </div>
  );
}
