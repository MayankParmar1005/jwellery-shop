import { BackToTop } from "@/components/layout/BackToTop";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { About } from "@/components/sections/About";
import { Collections } from "@/components/sections/Collections";
import { Contact } from "@/components/sections/Contact";
import { FeaturedCollection } from "@/components/sections/FeaturedCollection";
import { Hero } from "@/components/sections/Hero";
import { Showroom } from "@/components/sections/Showroom";
import { Testimonials } from "@/components/sections/Testimonials";

/**
 * GUJARAT GOLD — single-page luxury jewellery showcase.
 * Composition root. All seven sections are fully built and rendered here.
 */
export default function App() {
  return (
    <SmoothScroll>
      <Navbar />
      <main className="bg-background">
        <Hero />
        <Collections />
        <FeaturedCollection />
        <About />
        <Showroom />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
    </SmoothScroll>
  );
}
