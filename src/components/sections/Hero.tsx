import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { sectionIds } from "@/lib/site-data";
import { ArrowRight, MapPin } from "lucide-react";
import { type Variants, motion, useReducedMotion } from "motion/react";

/**
 * Hero — full-viewport luxury jewellery hero.
 * Background image with dark overlay gradient for text legibility,
 * staggered entrance animations on headline, subheading and CTAs.
 * Mobile-first: text scales down, buttons stack on small screens.
 */
const HERO_IMAGE = "/assets/generated/hero-jewellery.dim_1920x1080.jpg";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18, delayChildren: 0.15 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export function Hero() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({
    threshold: 0.1,
    once: true,
  });
  const prefersReduced = useReducedMotion();
  const shouldAnimate = isVisible && !prefersReduced;

  return (
    <section
      id={sectionIds.home}
      ref={ref}
      aria-label="Hero — Crafting Timeless Elegance"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden scroll-mt-20"
    >
      {/* Background image */}
      <img
        src={HERO_IMAGE}
        alt="Luxury gold necklace with diamonds displayed on black velvet under warm spotlight"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        fetchPriority="high"
      />
      {/* Dark overlay gradient for legibility — heavier at bottom-left where text sits */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/55 to-black/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-24 text-center sm:px-8 md:py-32">
        <motion.div
          variants={container}
          initial={prefersReduced ? false : "hidden"}
          animate={
            shouldAnimate ? "show" : prefersReduced ? undefined : "hidden"
          }
          className="flex flex-col items-center"
        >
          {/* Eyebrow */}
          <motion.p
            variants={item}
            className="mb-6 font-body text-xs uppercase tracking-[0.4em] text-accent sm:text-sm"
            data-ocid="hero.eyebrow"
          >
            Heritage Crafted in Gold &amp; Diamond
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="font-display text-4xl font-light leading-[1.1] text-white sm:text-6xl md:text-7xl lg:text-8xl"
            data-ocid="hero.headline"
          >
            Crafting{" "}
            <span className="text-gradient-gold font-medium italic">
              Timeless Elegance
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={item}
            className="mt-6 max-w-2xl font-body text-base leading-relaxed text-white/85 sm:text-lg md:text-xl"
            data-ocid="hero.subheading"
          >
            Discover handcrafted gold and diamond jewellery designed for every
            special moment.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="mt-10 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row sm:gap-5"
          >
            <a
              href={`#${sectionIds.collections}`}
              data-ocid="hero.primary_button"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-gold px-8 py-4 font-body text-sm font-semibold uppercase tracking-wider text-secondary shadow-lg shadow-primary/30 transition-smooth hover:shadow-xl hover:shadow-primary/40 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
            >
              Explore Collection
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href={`#${sectionIds.contact}`}
              data-ocid="hero.secondary_button"
              className="glass inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 font-body text-sm font-semibold uppercase tracking-wider text-white transition-smooth hover:border-primary/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
            >
              <MapPin className="size-4" />
              Visit Showroom
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/40 p-1.5">
          <motion.span
            className="block h-2 w-1 rounded-full bg-white/80"
            animate={
              prefersReduced
                ? undefined
                : { y: [0, 10, 0], opacity: [1, 0.3, 1] }
            }
            transition={{
              duration: 1.8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
