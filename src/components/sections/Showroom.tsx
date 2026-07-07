import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { sectionIds } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Maximize2 } from "lucide-react";
import { useState } from "react";

/**
 * Showroom gallery — luxury jewellery boutique imagery.
 *
 * All image paths are AI-generated placeholders under /assets/generated/.
 * Swap each entry's `src` with real showroom photography when available;
 * no JSX changes required.
 */
type ShowroomImage = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

const showroomImages: ShowroomImage[] = [
  {
    id: "sr-1",
    // Placeholder — swap with real showroom interior photo.
    src: "/assets/generated/showroom-1.dim_1024x768.jpg",
    alt: "Luxury jewellery showroom interior with marble floors, chandelier and warm ambient lighting",
    caption: "Our flagship showroom — marble, gold and light in harmony",
  },
  {
    id: "sr-2",
    // Placeholder — swap with real display cabinet photo.
    src: "/assets/generated/showroom-2.dim_1024x768.jpg",
    alt: "Gold jewellery display cabinet with velvet-lined glass cases under warm spotlights",
    caption:
      "Velvet-lined cases where every piece is presented like a treasure",
  },
  {
    id: "sr-3",
    // Placeholder — swap with real showroom entrance photo.
    src: "/assets/generated/showroom-3.dim_1024x768.jpg",
    alt: "Showroom entrance with gold-accented archway, marble columns and glass display windows",
    caption: "An entrance designed to make every visit feel like an occasion",
  },
  {
    id: "sr-4",
    // Placeholder — swap with real product display close-up.
    src: "/assets/generated/showroom-4.dim_1024x768.jpg",
    alt: "Close-up of gold bangles and diamond rings on black velvet under soft spotlights",
    caption: "Diamond and gold, lit to reveal every facet",
  },
  {
    id: "sr-5",
    // Placeholder — swap with real consultation lounge photo.
    src: "/assets/generated/showroom-5.dim_1024x768.jpg",
    alt: "Private consultation lounge with velvet seating and gold-accented coffee table",
    caption: "A private lounge for unhurried, one-on-one consultations",
  },
  {
    id: "sr-6",
    // Placeholder — swap with real bridal display photo.
    src: "/assets/generated/showroom-6.dim_1024x768.jpg",
    alt: "Bridal jewellery display with ornate gold necklaces on mannequin busts under golden lighting",
    caption: "The bridal alcove — where heirlooms begin their journey",
  },
];

export function Showroom() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : showroomImages[activeIndex];

  return (
    <section
      id={sectionIds.store}
      aria-label="Our Showroom"
      className="scroll-mt-24 bg-background px-4 py-24 sm:px-6 lg:px-8"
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
            Visit Us
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Our <span className="text-gradient-gold">Showroom</span>
          </h2>
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-gold" />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Step into a space where heritage meets modern luxury. Our Ahmedabad
            showroom is designed as a sanctuary of fine jewellery — warm
            lighting, velvet-lined displays and private consultation lounges
            where every visit becomes a cherished memory.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {showroomImages.map((image, index) => (
            <button
              key={image.id}
              type="button"
              data-ocid={`showroom.image.${index + 1}`}
              aria-label={`Open image: ${image.caption}`}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card text-left soft-shadow transition-smooth",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                "hover:-translate-y-1 hover:shadow-elevated",
              )}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              {/* Soft gold gradient glow overlay (lighting effect) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/45 via-primary/5 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.92_0.05_90/0.35),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              {/* Caption */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-end justify-between gap-3">
                  <p className="font-display text-sm font-medium text-background drop-shadow-sm sm:text-base">
                    {image.caption}
                  </p>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background/20 text-background backdrop-blur-sm transition-smooth group-hover:bg-background/30">
                    <Maximize2 className="size-4" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      <Dialog
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogContent
          data-ocid="showroom.lightbox.dialog"
          className="w-fit max-w-[calc(100vw-2rem)] border-primary/30 bg-background/95 p-0 overflow-hidden"
          showCloseButton
        >
          <DialogTitle className="sr-only">Showroom image preview</DialogTitle>
          {active && (
            <figure className="relative overflow-hidden rounded-xl">
              <img
                src={active.src}
                alt={active.alt}
                className="block max-h-[75vh] w-full object-contain"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/70 to-transparent px-6 py-5">
                <DialogDescription className="font-display text-lg font-medium text-primary drop-shadow-[0_1px_2px_oklch(0.15_0.02_90/0.85)]">
                  {active.caption}
                </DialogDescription>
              </div>
            </figure>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
