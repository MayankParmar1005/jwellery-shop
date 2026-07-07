import { useEffect, useRef, useState } from "react";

type Options = {
  /** How much of the element must be visible before revealing. Default 0.15. */
  threshold?: number;
  /** Reveal only once (default true) or every time it enters the viewport. */
  once?: boolean;
  /** Root margin around the viewport. Default "0px 0px -10% 0px". */
  rootMargin?: string;
};

/**
 * Scroll-triggered reveal hook.
 * Attach the returned ref to any element; `isVisible` flips to true the first
 * time the element scrolls into view, enabling fade/slide-up animations.
 * Honors prefers-reduced-motion by revealing immediately.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  once = true,
  rootMargin = "0px 0px -10% 0px",
}: Options = {}) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setIsVisible(false);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once, rootMargin]);

  return { ref, isVisible } as const;
}
