import { Hero } from "@/components/salon/Hero";
import { Services } from "@/components/salon/Services";
import { Pricing } from "@/components/salon/Pricing";
import { Gallery } from "@/components/salon/Gallery";
import { Transformations } from "@/components/salon/Transformations";
import { Testimonials } from "@/components/salon/Testimonials";
import { BookingCalendars } from "@/components/salon/BookingCalendars";
import { Contact } from "@/components/salon/Contact";
import { Footer } from "@/components/salon/Footer";
import { Navigation } from "@/components/salon/Navigation";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Services />
      <Pricing />
      <Gallery />
      <Transformations />
      <Testimonials />
      <BookingCalendars />
      <Contact />
      <Footer />
    </div>
  );
}
