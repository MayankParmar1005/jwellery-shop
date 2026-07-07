import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import {
  WHATSAPP_MESSAGE,
  WHATSAPP_NUMBER,
  businessHours,
} from "@/lib/site-data";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { type FormEvent, useState } from "react";
import { SiWhatsapp } from "react-icons/si";

/**
 * Contact — premium black contact section for GUJARAT GOLD.
 *
 * PLACEHOLDERS TO REPLACE BEFORE LAUNCH:
 *  - WHATSAPP_NUMBER  → src/lib/site-data.ts (currently "9198XXXXXXX")
 *  - PHONE_DISPLAY    → real showroom phone (currently "+91 98XXX XXXXX")
 *  - EMAIL_DISPLAY    → real contact email (currently "contact@gujaratgold.com")
 *  - MAP_IMAGE        → swap /assets/generated/map-placeholder.dim_1024x768.jpg
 *                       with a real Google Maps embed iframe.
 *  - The address below is the Ahmedabad / Maninagar showroom per the brief.
 */

// PLACEHOLDER — replace with the real showroom phone number.
const PHONE_DISPLAY = "+91 98XXX XXXXX";
const PHONE_HREF = "+9198XXXXXXX";

// PLACEHOLDER — replace with the real contact email address.
const EMAIL_DISPLAY = "contact@gujaratgold.com";

// PLACEHOLDER — replace with a real Google Maps embed (iframe) for the
// Maninagar, Ahmedabad showroom. This stylized image is a stand-in.
const MAP_IMAGE = "/assets/generated/map-placeholder.dim_1024x768.jpg";

// Full showroom address per brief (Ahmedabad / Maninagar).
const ADDRESS_LINES = [
  "GF, Shop No. 3 & 4, Prism Complex,",
  "Kankariya Road, Shahalam Tolnaka,",
  "Kankaria, Maninagar,",
  "Ahmedabad, Gujarat 380028",
];

const revealBase =
  "transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none";
const revealHidden = "opacity-0 translate-y-8";
const revealShown = "opacity-100 translate-y-0";

export function Contact() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [submitted, setSubmitted] = useState(false);

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE,
  )}`;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Static site form: show a local success state.
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      aria-label="Contact GUJARAT GOLD"
      className="relative scroll-mt-24 overflow-hidden bg-secondary text-secondary-foreground"
    >
      {/* Gold top accent line */}
      <div className="h-px w-full bg-gradient-gold opacity-80" />

      {/* Decorative gold glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-0 size-96 rounded-full bg-primary/10 blur-3xl"
      />

      <div
        ref={ref}
        className="container relative grid gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28"
      >
        {/* ───────── Left column — contact information ───────── */}
        <div
          className={`space-y-8 ${revealBase} ${
            isVisible ? revealShown : revealHidden
          }`}
        >
          <header className="space-y-3">
            <p className="font-display text-sm uppercase tracking-[0.3em] text-primary">
              Visit Our Showroom
            </p>
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
              <span className="text-gradient-gold">GUJARAT GOLD</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-secondary-foreground/70">
              Step into our Maninagar showroom in Ahmedabad and discover
              handcrafted gold and diamond jewellery — where heritage meets
              modern luxury.
            </p>
          </header>

          {/* Address */}
          <div className="space-y-2">
            <h3 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              <MapPin className="size-4" aria-hidden />
              Address
            </h3>
            <address className="not-italic text-sm leading-relaxed text-secondary-foreground/80">
              {ADDRESS_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          {/* Phone & email */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <h3 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                <Phone className="size-4" aria-hidden />
                Phone
              </h3>
              {/* PLACEHOLDER phone number — replace PHONE_DISPLAY / PHONE_HREF */}
              <a
                href={`tel:${PHONE_HREF}`}
                data-ocid="contact.phone_link"
                className="block text-sm text-secondary-foreground/80 transition-smooth hover:text-primary"
              >
                {PHONE_DISPLAY}
              </a>
            </div>
            <div className="space-y-1.5">
              <h3 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                <Mail className="size-4" aria-hidden />
                Email
              </h3>
              {/* PLACEHOLDER email — replace EMAIL_DISPLAY */}
              <a
                href={`mailto:${EMAIL_DISPLAY}`}
                data-ocid="contact.email_link"
                className="block break-words text-sm text-secondary-foreground/80 transition-smooth hover:text-primary"
              >
                {EMAIL_DISPLAY}
              </a>
            </div>
          </div>

          {/* Business hours */}
          <div className="space-y-2">
            <h3 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              <Clock className="size-4" aria-hidden />
              Showroom Hours
            </h3>
            <ul className="space-y-1.5 text-sm">
              {businessHours.map((b) => (
                <li
                  key={b.day}
                  className="flex justify-between gap-4 text-secondary-foreground/80"
                >
                  <span>{b.day}</span>
                  <span className="text-secondary-foreground/95">
                    {b.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Map placeholder */}
          <figure className="space-y-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Find Us
            </h3>
            {/* PLACEHOLDER — replace MAP_IMAGE with a real Google Maps embed iframe. */}
            <div className="relative overflow-hidden rounded-2xl border border-primary/30 soft-shadow">
              <img
                src={MAP_IMAGE}
                alt="Stylized map showing the GUJARAT GOLD showroom location in Maninagar, Ahmedabad"
                width={1024}
                height={768}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xs font-medium uppercase tracking-[0.2em] text-primary/0">
                {/* invisible spacer for layout balance */}
              </span>
            </div>
            <figcaption className="text-xs text-secondary-foreground/50">
              Stylized map placeholder — replace with a live Google Maps embed
              of Prism Complex, Maninagar, Ahmedabad.
            </figcaption>
          </figure>

          {/* WhatsApp button */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="contact.whatsapp_button"
            aria-label="Chat with GUJARAT GOLD on WhatsApp"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-primary/50 bg-gradient-gold px-6 py-4 text-base font-semibold text-secondary shadow-elevated transition-smooth hover:-translate-y-0.5 hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-secondary sm:w-auto"
          >
            <SiWhatsapp
              className="size-5 text-[#25D366] transition-smooth group-hover:scale-110"
              aria-hidden
            />
            <span>Chat on WhatsApp</span>
            {/* PLACEHOLDER: WHATSAPP_NUMBER in site-data.ts is "9198XXXXXXX" — replace with real number. */}
          </a>
        </div>

        {/* ───────── Right column — contact form ───────── */}
        <div
          className={`glass rounded-3xl p-6 soft-shadow sm:p-8 lg:p-10 ${revealBase} ${
            isVisible ? `${revealShown} [transition-delay:150ms]` : revealHidden
          }`}
        >
          {submitted ? (
            <output
              aria-live="polite"
              data-ocid="contact.success_state"
              className="flex h-full min-h-[24rem] flex-col items-center justify-center space-y-4 text-center"
            >
              <div
                aria-hidden
                className="flex size-16 items-center justify-center rounded-full bg-gradient-gold text-secondary shadow-elevated"
              >
                <svg
                  className="size-8"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  role="img"
                  aria-label="Message sent successfully"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-semibold text-gradient-gold">
                Thank You
              </h3>
              <p className="max-w-sm text-sm leading-relaxed text-secondary-foreground/75">
                Your message has been received. Our team will reach out shortly.
                For immediate assistance, message us on WhatsApp.
              </p>
              <Button
                type="button"
                variant="outline"
                size="lg"
                data-ocid="contact.reset_button"
                onClick={() => setSubmitted(false)}
                className="mt-2 border-primary/50 text-primary hover:bg-primary/10 hover:text-primary"
              >
                Send another message
              </Button>
            </output>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6"
              aria-label="Contact form"
            >
              <div className="space-y-2">
                <p className="font-display text-sm uppercase tracking-[0.3em] text-primary">
                  Send a Message
                </p>
                <h3 className="font-display text-2xl font-semibold text-secondary-foreground">
                  We'd Love to Hear From You
                </h3>
                <p className="text-sm text-secondary-foreground/70">
                  Share your enquiry and our team will respond personally.
                </p>
              </div>

              {/* Name */}
              <div className="space-y-2">
                <Label
                  htmlFor="contact-name"
                  className="text-secondary-foreground/90"
                >
                  Full Name
                </Label>
                <Input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  data-ocid="contact.name_input"
                  aria-required="true"
                  className="h-11 rounded-xl border-primary/30 bg-secondary-foreground/5 text-secondary-foreground placeholder:text-secondary-foreground/40 focus-visible:border-primary focus-visible:ring-primary/40"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label
                  htmlFor="contact-email"
                  className="text-secondary-foreground/90"
                >
                  Email Address
                </Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  data-ocid="contact.email_input"
                  aria-required="true"
                  className="h-11 rounded-xl border-primary/30 bg-secondary-foreground/5 text-secondary-foreground placeholder:text-secondary-foreground/40 focus-visible:border-primary focus-visible:ring-primary/40"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label
                  htmlFor="contact-message"
                  className="text-secondary-foreground/90"
                >
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us what you're looking for…"
                  data-ocid="contact.message_input"
                  aria-required="true"
                  className="min-h-28 rounded-xl border-primary/30 bg-secondary-foreground/5 text-secondary-foreground placeholder:text-secondary-foreground/40 focus-visible:border-primary focus-visible:ring-primary/40"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                data-ocid="contact.submit_button"
                className="w-full rounded-xl bg-gradient-gold text-secondary shadow-elevated transition-smooth hover:-translate-y-0.5 hover:opacity-95 sm:w-auto"
              >
                Send Message
              </Button>

              <p className="text-xs text-secondary-foreground/50">
                This form does not send an email. Your message is acknowledged
                locally — please use WhatsApp or phone for urgent enquiries.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
