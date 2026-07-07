import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { type Collection, collections, sectionIds } from "@/lib/site-data";
import { ArrowUpRight } from "lucide-react";
import { type Variants, motion, useReducedMotion } from "motion/react";

/**
 * Collections — responsive grid of 8 luxury jewellery category cards.
 * Each card: image (zoom on hover), name in Fraunces, short description,
 * gold border glow + lift on hover. Scroll-triggered staggered entrance.
 * Mobile 1 col → tablet 2 col → desktop 4 col.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const gridContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

function CollectionCard({
  collection,
  index,
}: {
  collection: Collection;
  index: number;
}) {
  return (
    <motion.article
      variants={cardItem}
      data-ocid={`collections.item.${index + 1}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card soft-shadow transition-smooth hover:-translate-y-2 hover:border-primary/60 hover:shadow-[0_18px_50px_rgba(201,162,39,0.18)]"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={collection.image}
          alt={`${collection.name} — luxury jewellery from GUJARAT GOLD`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Gold gradient sheen on hover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        {/* Index badge */}
        <span className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-secondary/80 font-body text-xs font-semibold text-primary backdrop-blur-sm">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-medium text-foreground">
            {collection.name}
          </h3>
          <ArrowUpRight
            className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </div>
        <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-muted-foreground">
          {collection.description}
        </p>
        {/* Gold underline accent */}
        <div
          aria-hidden="true"
          className="mt-5 h-px w-12 bg-gradient-gold transition-all duration-500 group-hover:w-full"
        />
      </div>
    </motion.article>
  );
}

export function Collections() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({
    threshold: 0.12,
    once: true,
  });
  const prefersReduced = useReducedMotion();
  const shouldAnimate = isVisible && !prefersReduced;

  return (
    <section
      id={sectionIds.collections}
      aria-label="Our Collections"
      className="scroll-mt-20 bg-background px-6 py-20 sm:px-8 md:py-28"
    >
      <div ref={ref} className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={
              shouldAnimate
                ? { opacity: 1, y: 0 }
                : prefersReduced
                  ? undefined
                  : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.6, ease: EASE }}
            className="font-body text-xs uppercase tracking-[0.4em] text-primary"
            data-ocid="collections.eyebrow"
          >
            Curated Categories
          </motion.p>
          <motion.h2
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={
              shouldAnimate
                ? { opacity: 1, y: 0 }
                : prefersReduced
                  ? undefined
                  : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="mt-4 font-display text-3xl font-light text-foreground sm:text-4xl md:text-5xl"
            data-ocid="collections.heading"
          >
            Our Collections
          </motion.h2>
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={
              shouldAnimate
                ? { opacity: 1, y: 0 }
                : prefersReduced
                  ? undefined
                  : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
            className="mt-5 font-body text-base leading-relaxed text-muted-foreground sm:text-lg"
            data-ocid="collections.intro"
          >
            Eight signature categories of handcrafted gold and diamond jewellery
            — each piece a celebration of heritage, artistry and the moments
            that matter most.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          variants={gridContainer}
          initial={prefersReduced ? false : "hidden"}
          animate={
            shouldAnimate ? "show" : prefersReduced ? undefined : "hidden"
          }
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-16 md:gap-7 lg:grid-cols-4"
        >
          {collections.map((collection, index) => (
            <CollectionCard
              key={collection.id}
              collection={collection}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Collections;
