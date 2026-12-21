import { SITE_NAME } from "@/lib/cv-data";

/** Per-page <head> data: a title in the form "Page | Augustin Kimonyo" plus matching social tags. */
export function pageHead({ title, description }) {
  const full = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Gender and Social Inclusion Expert`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
