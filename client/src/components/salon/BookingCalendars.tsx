import { SectionDivider } from "./SectionDivider";

export function BookingCalendars() {
  return (
    <section id="booking" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider text="BOOK WITH OUR STYLISTS" className="mb-12 md:mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mona's Calendar */}
          <div className="rounded-lg overflow-hidden border border-border/50 shadow-sm">
            <div className="bg-accent/10 px-6 py-4 border-b border-border/50">
              <h3 className="font-serif text-xl md:text-2xl font-bold text-center text-foreground">
                Mona
              </h3>
            </div>
            <div className="p-6 bg-background">
              <iframe
                src="https://api.projectelevate.biz/widget/service-menu/69a8a3217de6f36d53fb3e20"
                width="100%"
                height="600"
                frameBorder="0"
                allow="payment"
                data-testid="iframe-booking-mona"
              />
            </div>
          </div>

          {/* Chari's Calendar */}
          <div className="rounded-lg overflow-hidden border border-border/50 shadow-sm">
            <div className="bg-accent/10 px-6 py-4 border-b border-border/50">
              <h3 className="font-serif text-xl md:text-2xl font-bold text-center text-foreground">
                Chari
              </h3>
            </div>
            <div className="p-6 bg-background">
              <iframe
                src="https://api.projectelevate.biz/widget/service-menu/69b05d601f3236eeefad2714"
                width="100%"
                height="600"
                frameBorder="0"
                allow="payment"
                data-testid="iframe-booking-chari"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
