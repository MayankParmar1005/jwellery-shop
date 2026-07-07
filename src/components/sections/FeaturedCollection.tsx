import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { featuredProducts, sectionIds } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import type { ComponentProps } from "react";

/**
 * Featured Collection — premium black-background section highlighting
 * exclusive jewellery pieces. Cards use glassmorphism on the dark surface,
 * gold "Price on Request" labels (no numeric prices), and a gold-hover
 * "View Collection" button. Scroll-triggered entrance animations.
 *
 * Generated product images live at /assets/generated/featured-<n>.dim_800x1000.jpg
 * and are mapped 1:1 to the featuredProducts entries from site-data.ts.
 * Swap the GENERATED_IMAGE paths to replace with real product photography.
 */
const EASE = [0.22, 1, 0.36, 1] as const;

const GENERATED_IMAGE: Record<string, string> = {
  "fp-1": "/assets/generated/featured-1.dim_800x1000.jpg",
  "fp-2": "/assets/generated/featured-2.dim_800x1000.jpg",
  "fp-3": "/assets/generated/featured-3.dim_800x1000.jpg",
  "fp-4": "/assets/generated/featured-4.dim_800x1000.jpg",
  "fp-5": "/assets/generated/featured-5.dim_800x1000.jpg",
  "fp-6": "/assets/generated/featured-6.dim_800x1000.jpg",
};

const ALT_TEXT: Record<string, string> = {
  "fp-1":
    "Royal Bridal Haar — multi-layered gold rani haar necklace with polki diamonds and pearl drops on black velvet",
  "fp-2":
    "Solitaire Diamond Ring — brilliant-cut solitaire in a gold and platinum setting on black satin",
  "fp-3":
    "Heritage Gold Kada — pair of broad 22K gold bangles with traditional Indian engraving on black velvet",
  "fp-4":
    "Chandbali Earrings — crescent gold earrings with polki diamonds, pearls and ruby accents on a black stand",
  "fp-5":
    "Diamond Mangalsutra — black beaded chain with an ornate gold and diamond pendant on black satin",
  "fp-6":
    "Temple Necklace Set — South Indian gold necklace with deity motifs, ruby and emerald accents on a black bust",
};

type FeaturedCardProps = {
  product: (typeof featuredProducts)[number];
  index: number;
};

function FeaturedCard({ product, index }: FeaturedCardProps) {
  const { ref, isVisible } = useScrollReveal<HTMLLIElement>({
    threshold: 0.2,
    rootMargin: "0px 0px -8% 0px",
  });
  const image = GENERATED_IMAGE[product.id] ?? product.image;
  const alt = ALT_TEXT[product.id] ?? product.name;

  return (
    <motion.li
      ref={ref}
      data-ocid={`featured.item.${index + 1}`}
      initial={{ opacity: 0, y: 36 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.12,
        ease: EASE,
      }}
      className="group relative flex flex-col overflow-hidden rounded-[1.25rem] border border-primary/25 bg-secondary/60 glass soft-shadow transition-smooth hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-elevated"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Dark gradient for legibility + gold sheen on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-gold opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-20" />

        {/* Category chip */}
        <span className="absolute left-4 top-4 rounded-full border border-primary/40 bg-secondary/70 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-primary backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-xl font-semibold leading-snug text-accent">
          {product.name}
        </h3>

        <p
          data-ocid={`featured.price_label.${index + 1}`}
          className="text-sm font-medium uppercase tracking-[0.22em] text-gradient-gold"
        >
          {product.priceLabel}
        </p>

        <div className="mt-auto pt-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            data-ocid={`featured.view_collection_button.${index + 1}`}
            className={cn(
              "w-full justify-center gap-2 rounded-full border-primary/50 bg-transparent text-accent",
              "transition-smooth hover:border-transparent hover:bg-gradient-gold hover:text-secondary",
              "focus-visible:ring-primary/40",
            )}
          >
            <a href={`#${sectionIds.collections}`}>
              View Collection
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </Button>
        </div>
      </div>
    </motion.li>
  );
}

type SectionHeadingProps = ComponentProps<"div">;

function SectionHeading({ className, ...props }: SectionHeadingProps) {
  return (
    <div
      className={cn("mx-auto max-w-2xl text-center", className)}
      {...props}
    />
  );
}

export function FeaturedCollection() {
  const { ref, isVisible } = useScrollReveal<HTMLUListElement>({
    threshold: 0.2,
  });

  return (
    <section
      id={sectionIds.featured}
      aria-label="Featured Collection"
      className="relative scroll-mt-24 overflow-hidden bg-secondary py-20 text-secondary-foreground sm:py-28"
    >
      {/* Decorative gold radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, oklch(0.74 0.16 85 / 0.18), transparent 70%)",
        }}
      />
      {/* Subtle gold top hairline */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-gold opacity-70"
      />

      <div className="container relative">
        <SectionHeading>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-display text-xs uppercase tracking-[0.4em] text-primary"
          >
            Curated Exclusivity
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-4 font-display text-4xl font-semibold leading-tight text-gradient-gold sm:text-5xl"
          >
            Featured Collection
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-5 text-base leading-relaxed text-secondary-foreground/70 sm:text-lg"
          >
            A handpicked curation of our most coveted creations — each piece a
            singular expression of heritage craftsmanship, certified purity and
            timeless design.
          </motion.p>
        </SectionHeading>

        <ul
          ref={ref}
          aria-label="Featured jewellery pieces"
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8"
        >
          {featuredProducts.map((product, index) => (
            <FeaturedCard key={product.id} product={product} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
