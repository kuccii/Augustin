/** One line of the experience timeline: year on the left, what and for whom on the right. */
export default function ProjectRow({ year, title, client, role }) {
  return (
    <li className="grid gap-1 border-t border-border py-4 first:border-t-0 md:grid-cols-[7.5rem_1fr] md:gap-6">
      <span className="text-sm font-medium tabular-nums text-muted-foreground md:pt-0.5">{year}</span>
      <div>
        <h3 className="font-medium leading-snug">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {client}
          {role ? <><span aria-hidden="true"> · </span><span className="sr-only">, </span>{role}</> : null}
        </p>
      </div>
    </li>
  );
}
