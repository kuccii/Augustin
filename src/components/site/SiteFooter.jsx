import { Link } from "@tanstack/react-router";
import { Download, Mail, MapPin } from "lucide-react";
import Container from "@/components/site/Container";
import { NAV } from "@/components/site/SiteHeader";
import { CONTACT_EMAIL, CV_URL, LOCATION, SITE_NAME, SITE_TITLE } from "@/lib/cv-data";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40 print:hidden">
      <Container className="grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold">{SITE_NAME}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{SITE_TITLE}.</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {[...NAV, { to: "/contact", label: "Contact" }].map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="underline-offset-4 hover:text-brand-ink hover:underline">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Get in touch</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 underline-offset-4 hover:text-brand-ink hover:underline"><Mail className="h-4 w-4" aria-hidden="true" />{CONTACT_EMAIL}</a></li>
            <li className="inline-flex items-center gap-2 text-muted-foreground"><MapPin className="h-4 w-4" aria-hidden="true" />{LOCATION}</li>
            <li><a href={CV_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:text-brand-ink hover:underline"><Download className="h-4 w-4" aria-hidden="true" />Download CV (PDF)</a></li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-border">
        <Container className="py-5 text-xs text-muted-foreground">© {SITE_NAME}. All rights reserved.</Container>
      </div>
    </footer>
  );
}
