import { SectionDivider } from "./SectionDivider";
import { BookingForm } from "./BookingForm";

export function Booking() {
  return (
    <section id="booking" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider text="BOOK APPOINTMENT" className="mb-12 md:mb-16" />
        
        <p className="text-center text-lg text-foreground/80 mb-12 max-w-3xl mx-auto">
          Ready to transform your look? Book your appointment today and let our expert stylists help you achieve your beauty goals.
        </p>

        <BookingForm />
      </div>
    </section>
  );
}
