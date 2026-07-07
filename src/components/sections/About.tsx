import { useAnimatedCounter } from "@/hooks/use-animated-counter";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { brand, sectionIds, stats } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

/**
 * About — white-background section telling the Gujarat Gold brand story.
 * Two-column layout: story copy on the left, a luxury showroom image with a
 * gold frame accent on the right. Below, four animated counters (Years of
 * Trust, Happy Customers, Designs Crafted, Collections) count up from 0 on
 * scroll into view. Mobile-first: columns stack, counters in a 2x2 grid.
 *
 * Showroom image: /assets/generated/about-showroom.dim_1000x1200.jpg
 * Swap this path to replace with real showroom photography.
 */
const SHOWROOM_IMAGE = "/assets/generated/about-showroom.dim_1000x1200.jpg";

const SHOWROOM_ALT =
  "Interior of the Gujarat Gold luxury jewellery showroom — warm golden lighting, glass display cases, marble floors and a master jeweller examining a gold necklace with a loupe";

type CounterProps = {
  stat: (typeof stats)[number];
  index: number;
};

function Counter({ stat, index }: CounterProps) {
  const { ref, value } = useAnimatedCounter<HTMLSpanElement>({
    target: stat.value,
    duration: 2200,
  });
  const { ref: revealRef, isVisible } = useScrollReveal<HTMLDivElement>({
    threshold: 0.3,
  });

  return (
    <motion.div
      ref={revealRef}
      data-ocid={`about.counter.item.${index + 1}`}
      initial={{ opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{
        duration: 0.6,
        delay: (index % 4) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col items-center gap-2 rounded-2xl border border-primary/15 bg-card/60 p-6 text-center soft-shadow transition-smooth hover:border-primary/40 hover:-translate-y-1"
    >
      <span
        ref={ref}
        data-ocid={`about.counter.value.${index + 1}`}
        className="font-display text-4xl font-semibold tabular-nums text-gradient-gold sm:text-5xl"
        aria-label={`${stat.value}${stat.suffix} ${stat.label}`}
      >
        {value.toLocaleString("en-IN")}
        {stat.suffix}
      </span>
      <span className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground sm:text-sm">
        {stat.label}
      </span>
    </motion.div>
  );
}

export function About() {
  const { ref: storyRef, isVisible: storyVisible } =
    useScrollReveal<HTMLDivElement>({ threshold: 0.2 });
  const { ref: imageRef, isVisible: imageVisible } =
    useScrollReveal<HTMLDivElement>({ threshold: 0.25 });
  const { ref: countersRef, isVisible: countersVisible } =
    useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section
      id={sectionIds.about}
      aria-label="About Gujarat Gold"
      className="relative scroll-mt-24 bg-background py-20 sm:py-28"
    >
      <div className="container">
        {/* Two-column story + image */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Story */}
          <motion.div
            ref={storyRef}
            initial={{ opacity: 0, x: -32 }}
            animate={
              storyVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -32 }
            }
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1"
          >
            <p className="font-display text-xs uppercase tracking-[0.4em] text-primary">
              Our Heritage
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              A Trusted Jewellery Destination in{" "}
              <span className="text-gradient-gold">Ahmedabad</span>
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                For over four decades, Gujarat Gold has stood as a beacon of
                trust and artistry in the heart of Gujarat. What began as a
                small family atelier has flourished into a destination where
                generations of families return for moments that matter —
                weddings, anniversaries and the quiet milestones of everyday
                life.
              </p>
              <p>
                Every ornament that leaves our showroom carries the weight of
                uncompromising purity, certified diamonds and the patient hand
                of master karigars. We blend time-honoured techniques with
                considered, contemporary design, so each piece feels at once
                rooted in heritage and effortlessly modern.
              </p>
              <p>
                Beyond craftsmanship, we are defined by relationships. Our
                clients are not customers but custodians of stories — and we
                consider it a privilege to craft the gold and diamond heirlooms
                that will carry those stories forward for generations to come.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`#${sectionIds.collections}`}
                data-ocid="about.explore_collections_button"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-medium text-secondary shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Explore Our Collections
              </a>
              <a
                href={`#${sectionIds.store}`}
                data-ocid="about.visit_store_button"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 px-6 py-3 text-sm font-medium text-foreground transition-smooth hover:border-primary hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Visit Our Showroom
              </a>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{brand.name}</span>{" "}
              · Established {brand.established} · {brand.tagline}
            </p>
          </motion.div>

          {/* Image with gold frame accent */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: 32 }}
            animate={
              imageVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 32 }
            }
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <div className="relative">
              {/* Gold frame accent — offset behind the image */}
              <div
                aria-hidden
                className="absolute -right-4 -top-4 -z-10 h-full w-full rounded-[1.5rem] border border-primary/50 bg-gradient-gold/10"
              />
              <div
                aria-hidden
                className="absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-[1.5rem] border border-primary/30"
              />

              <div className="overflow-hidden rounded-[1.5rem] border border-primary/30 bg-card soft-shadow">
                <img
                  src={SHOWROOM_IMAGE}
                  alt={SHOWROOM_ALT}
                  loading="lazy"
                  className="aspect-[5/6] w-full object-cover"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-primary/30 bg-card/90 px-5 py-4 backdrop-blur-md soft-shadow sm:left-auto sm:right-6 sm:w-auto">
                <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-gradient-gold">
                  Master Craftsmanship
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Handcrafted by heritage karigars
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated counters */}
        <div
          ref={countersRef}
          className="mt-20 sm:mt-24"
          aria-label="Gujarat Gold at a glance"
        >
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            animate={
              countersVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.6 }}
            className="text-center font-display text-2xl font-semibold text-foreground sm:text-3xl"
          >
            Gujarat Gold at a Glance
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={
              countersVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
            }
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mx-auto mt-3 max-w-xl text-center text-sm text-muted-foreground sm:text-base"
          >
            Numbers that reflect decades of trust, artistry and devotion to the
            craft.
          </motion.p>

          <div
            className={cn(
              "mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4",
            )}
          >
            {stats.map((stat, index) => (
              <Counter key={stat.id} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
