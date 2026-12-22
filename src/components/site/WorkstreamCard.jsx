import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";

/** Card linking to one area of work, with an illustration on top. `meta` is a line such as "6 assignments · 2009 to 2023". */
export default function WorkstreamCard({ to, params, title, summary, meta, icon: Icon, image }) {
  return (
    <Link
      to={to}
      params={params}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground transition hover:-translate-y-0.5 hover:border-brand hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {image && (
        <div className="relative overflow-hidden bg-invert">
          <Image src={image} alt="" className="aspect-[16/10] w-full transition duration-500 group-hover:scale-105" />
          {Icon && <span className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-brand-foreground"><Icon className="h-5 w-5" aria-hidden="true" /></span>}
          <ArrowUpRight className="absolute right-3 top-3 h-6 w-6 text-white/80 transition group-hover:text-white" aria-hidden="true" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold leading-snug">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{summary}</p>
        <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-brand-ink">{meta}</p>
      </div>
    </Link>
  );
}
