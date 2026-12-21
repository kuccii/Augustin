import { cn } from "@/lib/utils";

/** Page-width wrapper: one consistent gutter and max width across the site. */
export default function Container({ as: Tag = "div", className, children, ...props }) {
  return (
    <Tag className={cn("mx-auto w-full max-w-6xl px-5 md:px-8", className)} {...props}>
      {children}
    </Tag>
  );
}
