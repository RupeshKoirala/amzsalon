import { SectionDivider } from "./SectionDivider";

export function BookingCalendars() {
  // Check if bookings are enabled via environment variable
  const isBookingEnabled = import.meta.env.VITE_BOOKINGS_ENABLED === 'true';

  if (!isBookingEnabled) {
    return null;
  }

  return (
    <section id="booking" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider text="BOOK AN APPOINTMENT" className="mb-12 md:mb-16" />

        <div className="rounded-lg overflow-hidden border border-border/50 shadow-sm max-w-2xl mx-auto">
          <iframe
            src="https://api.projectelevate.biz/widget/service-menus/amzsalon"
            width="100%"
            height="700"
            frameBorder="0"
            allow="payment"
            data-testid="iframe-booking"
          />
        </div>
      </div>
    </section>
  );
}
