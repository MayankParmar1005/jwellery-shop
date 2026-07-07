import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import { brand, navLinks } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const scrollY = useScrollPosition();
  const [open, setOpen] = useState(false);
  const scrolled = scrollY > 24;

  return (
    <header
      data-ocid="navbar"
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-smooth",
        scrolled ? "glass soft-shadow py-2" : "bg-transparent py-4",
      )}
    >
      <nav
        aria-label="Primary"
        className="container flex items-center justify-between gap-4"
      >
        {/* Wordmark */}
        <a
          href="#home"
          data-ocid="navbar.logo_link"
          aria-label={`${brand.name} — home`}
          className="group flex flex-col leading-none"
        >
          <span
            className={cn(
              "font-display text-xl font-semibold tracking-[0.18em] transition-smooth sm:text-2xl",
              scrolled ? "text-gradient-gold" : "text-accent",
            )}
          >
            GUJARAT
          </span>
          <span
            className={cn(
              "font-display text-[0.7rem] font-medium tracking-[0.42em] transition-smooth sm:text-xs",
              scrolled ? "text-primary" : "text-primary",
            )}
          >
            GOLD
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                data-ocid={`navbar.link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm font-medium transition-smooth",
                  "hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  scrolled
                    ? "text-foreground/80 hover:text-primary"
                    : "text-white/90 hover:text-accent",
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Button
          asChild
          variant="default"
          className="hidden bg-gradient-gold text-secondary shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-elevated md:inline-flex"
        >
          <a
            href="#contact"
            data-ocid="navbar.visit_us_button"
            className="font-medium"
          >
            Visit Our Showroom
          </a>
        </Button>

        {/* Mobile hamburger */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              data-ocid="navbar.open_menu_button"
              aria-label="Open navigation menu"
              className={cn(
                "md:hidden",
                scrolled
                  ? "text-foreground hover:text-primary"
                  : "text-white hover:text-accent",
              )}
            >
              <Menu className="size-6" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="glass w-[82%] max-w-sm border-l-primary/30 bg-background/85 p-0"
          >
            <SheetTitle className="sr-only">{brand.name} navigation</SheetTitle>
            <div className="flex h-full flex-col">
              <div className="border-b border-primary/20 px-6 py-6">
                <span className="font-display text-2xl font-semibold tracking-[0.18em] text-gradient-gold">
                  GUJARAT
                </span>
                <span className="block font-display text-xs tracking-[0.42em] text-primary">
                  GOLD
                </span>
              </div>
              <ul className="flex flex-col gap-1 px-4 py-6">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <SheetClose asChild>
                      <a
                        href={link.href}
                        data-ocid={`navbar.menu_link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                        className="block rounded-lg px-4 py-3 text-base font-medium text-foreground/85 transition-smooth hover:bg-accent/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {link.label}
                      </a>
                    </SheetClose>
                  </li>
                ))}
              </ul>
              <div className="mt-auto px-6 pb-8">
                <SheetClose asChild>
                  <Button
                    asChild
                    className="w-full bg-gradient-gold text-secondary shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-elevated"
                  >
                    <a href="#contact" data-ocid="navbar.menu_visit_us_button">
                      Visit Our Showroom
                    </a>
                  </Button>
                </SheetClose>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
