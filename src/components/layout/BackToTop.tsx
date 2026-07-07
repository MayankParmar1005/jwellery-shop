import { useScrollPosition } from "@/hooks/use-scroll-position";
import { cn } from "@/lib/utils";
import { ArrowUp } from "lucide-react";

/**
 * BackToTop — gold circular button fixed bottom-right (above the WhatsApp
 * button). Appears after the user scrolls down 600px. Smooth-scrolls to top.
 */
export function BackToTop() {
  const scrollY = useScrollPosition();
  const visible = scrollY > 600;

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      data-ocid="back_to_top.button"
      aria-label="Scroll back to top"
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed bottom-24 right-5 z-40 flex size-12 items-center justify-center rounded-full",
        "bg-gradient-gold text-secondary shadow-elevated transition-smooth",
        "hover:-translate-y-1 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="size-5" />
    </button>
  );
}
