import { SectionDivider } from "./SectionDivider";

export function BookingCalendars() {
  // Check if current date is before Monday, March 23, 2026
  const now = new Date();
  const bookingOpenDate = new Date(2026, 2, 23); // March 23, 2026
  const isBookingAvailable = now >= bookingOpenDate;

  return (
    <section id="booking" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider text="BOOK AN APPOINTMENT" className="mb-12 md:mb-16" />

        {isBookingAvailable ? (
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
        ) : (
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-accent/10 border border-border/50 rounded-lg p-8 md:p-12">
              <p className="text-lg md:text-xl font-medium text-foreground mb-2">
                Bookings Coming Soon
              </p>
              <p className="text-foreground/70">
                We're excited to welcome you! Bookings will be available starting Monday, March 23rd.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
