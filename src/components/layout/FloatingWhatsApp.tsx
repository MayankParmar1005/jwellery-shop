import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/lib/site-data";
import { MessageCircle } from "lucide-react";

/**
 * FloatingWhatsApp — fixed bottom-right green button with a pulse ring.
 *
 * NOTE: WHATSAPP_NUMBER is a PLACEHOLDER ("9198XXXXXXX"). Replace it in
 * src/lib/site-data.ts with the real WhatsApp business number
 * (digits only, country code prefix, e.g. 919876543210).
 */
export function FloatingWhatsApp() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid="whatsapp.button"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-elevated transition-smooth hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {/* Pulse ring */}
      <span
        aria-hidden
        className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-60 group-hover:opacity-40"
        style={{ animationDuration: "2.4s" }}
      />
      <MessageCircle className="relative size-7" />
    </a>
  );
}
