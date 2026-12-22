import { SITE_NAME, SITE_URL } from "@/lib/cv-data";

/** Per-page <head> data: title "Page | Augustin Kimonyo", description, canonical URL and social preview tags. */
export function pageHead({ title, description, path = "" }) {
  const full = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Gender and Social Inclusion Expert`;
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}/images/og.png`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:site_name", content: SITE_NAME },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
