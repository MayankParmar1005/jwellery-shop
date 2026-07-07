import { type ReactNode, useEffect } from "react";

/**
 * SmoothScroll — wraps the app and ensures anchor navigation scrolls smoothly.
 * - Sets `scroll-behavior: smooth` on the document element.
 * - Intercepts clicks on in-page `#anchor` links and uses scrollIntoView so the
 *   smooth behavior is consistent across browsers and respects the sticky navbar
 *   via CSS `scroll-margin-top` on section targets.
 * - Honors prefers-reduced-motion by falling back to instant jumps.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!prefersReduced) {
      document.documentElement.style.scrollBehavior = "smooth";
    }

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;

      event.preventDefault();
      el.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
      // Update the URL hash without an extra jump.
      history.replaceState(null, "", href);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return <>{children}</>;
}
