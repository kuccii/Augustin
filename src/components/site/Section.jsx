import { cn } from "@/lib/utils";

/** A titled block of a page. Pass `id` to make it linkable (#id) and to label the region for screen readers. */
export default function Section({ id, title, intro, action, className, children }) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("scroll-mt-24", className)}>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <h2 id={headingId} className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h2>
          {intro && <p className="mt-2 max-w-2xl text-muted-foreground">{intro}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
