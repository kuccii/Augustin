import { cn } from "@/lib/utils";

/** Small pill used for skills, countries, clients. */
export default function Chip({ className, children }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-sm text-card-foreground", className)}>
      {children}
    </span>
  );
}
