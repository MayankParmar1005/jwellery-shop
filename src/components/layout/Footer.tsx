import {
  brand,
  businessHours,
  collections,
  navLinks,
  socialLinks,
} from "@/lib/site-data";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";

const socialIcon = {
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
  youtube: Youtube,
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      data-ocid="footer"
      className="relative border-t-2 border-primary/60 bg-secondary text-secondary-foreground"
    >
      {/* Gold top accent line */}
      <div className="h-px w-full bg-gradient-gold opacity-80" />

      <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <div>
            <span className="font-display text-2xl font-semibold tracking-[0.18em] text-gradient-gold">
              GUJARAT
            </span>
            <span className="block font-display text-sm tracking-[0.42em] text-primary">
              GOLD
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-secondary-foreground/70">
            {brand.tagline}. Handcrafted gold and diamond jewellery from the
            heart of Ahmedabad, Gujarat — since {brand.established}.
          </p>
          <ul className="space-y-2 pt-2 text-sm text-secondary-foreground/80">
            <li className="flex items-start gap-2">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden
              />
              <span>
                {brand.address.line1}, {brand.address.line2},{" "}
                {brand.address.city}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-primary" aria-hidden />
              <a
                href={`tel:${brand.phone.replace(/\s/g, "")}`}
                data-ocid="footer.phone_link"
                className="transition-smooth hover:text-primary"
              >
                {brand.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-primary" aria-hidden />
              <a
                href={`mailto:${brand.email}`}
                data-ocid="footer.email_link"
                className="transition-smooth hover:text-primary"
              >
                {brand.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer quick links" className="space-y-4">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Explore
          </h3>
          <ul className="space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-ocid={`footer.link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                  className="text-secondary-foreground/70 transition-smooth hover:text-primary hover:underline underline-offset-4"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Collections */}
        <nav aria-label="Footer collections" className="space-y-4">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Collections
          </h3>
          <ul className="space-y-2 text-sm">
            {collections.slice(0, 6).map((c) => (
              <li key={c.id}>
                <a
                  href="#collections"
                  data-ocid={`footer.collection_link.${c.id}`}
                  className="text-secondary-foreground/70 transition-smooth hover:text-primary hover:underline underline-offset-4"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Hours + socials */}
        <div className="space-y-4">
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Showroom Hours
          </h3>
          <ul className="space-y-2 text-sm text-secondary-foreground/75">
            {businessHours.map((b) => (
              <li key={b.day} className="flex justify-between gap-4">
                <span>{b.day}</span>
                <span className="text-secondary-foreground/90">{b.hours}</span>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 pt-2">
            {socialLinks.map((s) => {
              const Icon = socialIcon[s.icon];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  data-ocid={`footer.social_link.${s.label.toLowerCase()}`}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-10 items-center justify-center rounded-full border border-primary/40 text-primary transition-smooth hover:bg-gradient-gold hover:text-secondary hover:border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
                >
                  <Icon className="size-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary/20">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-secondary-foreground/60 sm:flex-row">
          <p>
            © {year} {brand.name}. All rights reserved.
          </p>
          {/* <p>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined"
                  ? window.location.hostname
                  : "gujaratgold.in",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.caffeine_link"
              className="text-primary transition-smooth hover:underline underline-offset-4"
            >
              caffeine.ai
            </a>
          </p> */}
        </div>
      </div>
    </footer>
  );
}
