import { SectionDivider } from "./SectionDivider";
import { BookingForm } from "./BookingForm";
import elegantPricingImage from "@assets/generated_images/Elegant_pricing_display_e690228e.png";

export function Booking() {
  return (
    <section id="booking" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider text="BOOK APPOINTMENT" className="mb-12 md:mb-16" />
        
        {/* Elegant Service Banner */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl max-w-3xl mx-auto">
          <img 
            src={elegantPricingImage} 
            alt="Our luxury salon services" 
            className="w-full h-64 md:h-80 object-cover object-center"
          />
        </div>
        
        <p className="text-center text-lg text-foreground/80 mb-12 max-w-3xl mx-auto">
          Ready to transform your look? Book your appointment today and let our expert stylists help you achieve your beauty goals.
        </p>

        <BookingForm />
      </div>
    </section>
  );
}
