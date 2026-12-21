import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import Container from "@/components/site/Container";
import ThemeToggle from "@/components/site/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { SITE_NAME } from "@/lib/cv-data";

export const NAV = [
  { to: "/", label: "Home", exact: true },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/training", label: "Training" },
  { to: "/resume", label: "Resume" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur print:hidden">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" className="font-display text-xl font-semibold tracking-tight" aria-label={`${SITE_NAME}, home`}>
          Augustin <span className="text-brand-ink">Kimonyo</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: !!item.exact }}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:text-foreground data-[status=active]:text-foreground data-[status=active]:underline data-[status=active]:decoration-brand data-[status=active]:decoration-2 data-[status=active]:underline-offset-[10px]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="hidden h-9 px-4 text-sm hover:bg-brand hover:text-brand-foreground sm:inline-flex">
            <Link to="/contact">Contact</Link>
          </Button>
          <Button variant="outline" size="icon" className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </Container>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-[18rem]">
          <SheetHeader>
            <SheetTitle className="font-display text-xl">{SITE_NAME}</SheetTitle>
            <SheetDescription className="sr-only">Site navigation</SheetDescription>
          </SheetHeader>
          <nav aria-label="Mobile" className="mt-6 flex flex-col">
            {[...NAV, { to: "/contact", label: "Contact" }].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: !!item.exact }}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3.5 text-base font-medium text-muted-foreground data-[status=active]:text-foreground data-[status=active]:font-semibold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
