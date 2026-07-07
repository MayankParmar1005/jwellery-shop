import { useEffect, useRef, useState } from "react";

type Options = {
  /** Target number to count up to. */
  target: number;
  /** Animation duration in milliseconds. Default 2000. */
  duration?: number;
  /** Start only when the element scrolls into view. Default true. */
  startOnView?: boolean;
};

/**
 * Animated counter hook.
 * Returns a ref (attach to the element wrapping the number) and the current
 * animated value. The number eases from 0 → target over `duration` ms once the
 * element enters the viewport (or immediately if `startOnView` is false).
 * Honors prefers-reduced-motion by jumping straight to the target.
 */
export function useAnimatedCounter<T extends HTMLElement = HTMLSpanElement>({
  target,
  duration = 2000,
  startOnView = true,
}: Options) {
  const ref = useRef<T | null>(null);
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const run = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      if (prefersReduced) {
        setValue(target);
        return;
      }

      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutExpo for a premium decelerating count
        const eased = progress === 1 ? 1 : 1 - 2 ** (-10 * progress);
        setValue(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!startOnView) {
      run();
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      run();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            run();
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [target, duration, startOnView]);

  return { ref, value } as const;
}
