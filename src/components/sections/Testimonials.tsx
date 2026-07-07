import { Card, CardContent } from "@/components/ui/card";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { sectionIds, testimonials } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Quote, Star } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Testimonials — client voices for GUJARAT GOLD.
 * Avatar images are AI-generated placeholders under /assets/generated/.
 * Swap each testimonial's `photo` in lib/site-data.ts with real client
 * photography when available; no JSX changes required.
 */
function StarRating({ rating, name }: { rating: number; name: string }) {
  const stars: ReactNode[] = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <Star
        key={`star-${i}`}
        aria-hidden="true"
        className={cn(
          "size-4 transition-colors",
          i < rating
            ? "fill-primary text-primary"
            : "fill-muted text-muted-foreground/40",
        )}
      />,
    );
  }
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`${rating} out of 5 star rating from ${name}`}
    >
      {stars}
    </div>
  );
}

export function Testimonials() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id={sectionIds.testimonials}
      aria-label="What Our Clients Say"
      className="scroll-mt-24 bg-muted/40 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div
        ref={ref}
        className={cn(
          "mx-auto max-w-7xl transition-all duration-700 ease-out",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
        )}
      >
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-xs font-medium uppercase tracking-[0.4em] text-primary">
            Client Voices
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            What Our <span className="text-gradient-gold">Clients</span> Say
          </h2>
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-gold" />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            For four decades, families across Gujarat and beyond have trusted us
            with their most precious moments. Here are a few of their stories.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, index) => (
            <Card
              key={t.id}
              data-ocid={`testimonials.card.${index + 1}`}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-2xl border border-primary/15 bg-card/70 glass soft-shadow transition-smooth",
                "hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-elevated",
                "focus-within:ring-2 focus-within:ring-ring",
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0",
              )}
              style={{
                transitionDelay: isVisible ? `${index * 120}ms` : "0ms",
              }}
            >
              {/* Decorative quote mark */}
              <Quote
                aria-hidden="true"
                className="absolute top-5 right-5 size-10 text-primary/15 transition-smooth group-hover:text-primary/30"
              />

              <CardContent className="flex flex-1 flex-col items-center px-6 pt-8 pb-7 text-center">
                {/* Avatar */}
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-full bg-gradient-gold opacity-60 blur-sm transition-opacity group-hover:opacity-90"
                  />
                  <img
                    src={t.photo}
                    alt={`Portrait of ${t.name}, ${t.location}`}
                    loading="lazy"
                    className="relative size-20 rounded-full border-2 border-primary/40 object-cover"
                  />
                </div>

                {/* Rating */}
                <div className="mt-5">
                  <StarRating rating={t.rating} name={t.name} />
                </div>

                {/* Quote */}
                <blockquote className="mt-5 flex-1">
                  <p className="font-body text-sm italic leading-relaxed text-foreground/85 sm:text-[0.95rem]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </blockquote>

                {/* Name */}
                <figcaption className="mt-6 w-full">
                  <p className="font-display text-base font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-primary">
                    {t.location}
                  </p>
                </figcaption>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
