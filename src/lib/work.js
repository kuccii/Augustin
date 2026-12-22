import { TRAINING_GROUPS, WORKSTREAMS } from "@/lib/cv-data";

// Display helpers for the grouped experience data.

const firstYear = (year) => Number.parseInt(year, 10);

/** Stable anchor for an assignment, e.g. "revision-of-the-national-policy-against-gbv-2011". */
export const projectId = (title) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

export const toProject = ([year, title, client, role]) => ({ year, title, client, role });

export function getWorkstream(slug) {
  const stream = WORKSTREAMS.find((w) => w.slug === slug);
  if (!stream) return undefined;
  return { ...stream, projects: stream.projects.map(toProject) };
}

export const allWorkstreams = () => WORKSTREAMS.map((w) => getWorkstream(w.slug));

export const trainingCount = () => TRAINING_GROUPS.reduce((n, g) => n + g.items.length, 0);
export const consultancyCount = () => WORKSTREAMS.reduce((n, w) => n + w.projects.length, 0);

/** "2009 to 2026" from the project years of a stream (or of all of them). */
export function yearSpan(projects) {
  const years = projects.map((p) => firstYear(p.year)).filter(Number.isFinite);
  const lastYears = projects
    .map((p) => {
      const m = String(p.year).match(/(\d{4})(?:[–-](\d{2,4}))?/);
      if (!m) return NaN;
      if (!m[2]) return Number(m[1]);
      return m[2].length === 2 ? Number(m[1].slice(0, 2) + m[2]) : Number(m[2]);
    })
    .filter(Number.isFinite);
  if (!years.length) return "";
  const from = Math.min(...years);
  const to = Math.max(...lastYears);
  return from === to ? String(from) : `${from} to ${to}`;
}

/** Distinct client names, in order of first appearance. Combined entries ("A and B") are kept as written. */
export function clientsOf(projects) {
  return [...new Set(projects.map((p) => p.client))];
}
