import { SectionDivider } from "./SectionDivider";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import pricingBannerImage from "@assets/generated_images/Professional_haircut_service_9a671b87.png";

export function Pricing() {
  const hairServices = [
    { name: "Men's cut", price: 25, starting: true },
    { name: "Women's cut", price: 35, starting: true },
    { name: "Kid's cut", price: 20, starting: true },
    { name: "Blow dry and styling", price: 25, starting: true },
    { name: "Bang's trim", price: 10, starting: true },
    { name: "Deep Conditional Treatment", price: 20, starting: true },
    { name: "Color", price: 60, starting: true },
    { name: "Partial Highlight", price: 75, starting: true },
    { name: "Full Highlight", price: 85, starting: true },
    { name: "Brazilian Blowout", price: 135, starting: true },
    { name: "Eyebrow tint", price: 10, starting: false },
    { name: "Updo's", price: 25, starting: true },
    { name: "Head massage", price: 30, starting: false },
  ];

  const threadingServices = [
    { name: "Eyebrow", price: 11, starting: false },
    { name: "Upper Lip", price: 6, starting: false },
    { name: "Cheek", price: 8, starting: false },
    { name: "Chin", price: 5, starting: false },
    { name: "Forehead", price: 5, starting: false },
    { name: "Full Face", price: 25, starting: true },
  ];

  const waxingServices = [
    { name: "Eyebrow", price: 11, starting: false },
    { name: "Upper Lip", price: 6, starting: false },
    { name: "Chin", price: 6, starting: false },
    { name: "Cheek", price: 8, starting: false },
    { name: "Full face", price: 30, starting: true },
    { name: "Full Arm", price: 40, starting: false },
    { name: "Under Arm", price: 12, starting: false },
    { name: "Half Leg", price: 35, starting: false },
    { name: "Full Leg", price: 50, starting: false },
    { name: "Full Back", price: 30, starting: false },
    { name: "Bikini Wax", price: 35, starting: false },
  ];

  const facialServices = [
    { name: "Murad Facial", price: 75, starting: false },
    { name: "Diamond Facial", price: 70, starting: false },
    { name: "Dermalogical Facial", price: 99, starting: false },
  ];

  const PriceItem = ({ name, price, starting }: { name: string; price: number; starting: boolean }) => (
    <div className="flex items-center justify-between py-3 border-b border-border/50 last:border-0 hover-elevate active-elevate-2 px-2 -mx-2 rounded-md transition-all">
      <span className="text-sm md:text-base text-foreground font-medium">{name}</span>
      <span className="text-sm md:text-base font-semibold text-primary">
        ${price}
        {starting && <span className="text-xs text-muted-foreground ml-1">starting</span>}
      </span>
    </div>
  );

  return (
    <section id="pricing" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider text="PRICING" className="mb-12 md:mb-16" />
        
        {/* Beautiful Banner Image */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl max-w-2xl mx-auto">
          <img 
            src={pricingBannerImage} 
            alt="Professional hair styling services" 
            className="w-full h-96 object-cover object-center"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="border-card-border hover-elevate transition-all duration-300" data-testid="card-pricing-hair">
            <CardHeader className="border-b border-card-border pb-6">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-center text-foreground">
                Hair Services
              </h3>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-1">
                {hairServices.map((service, index) => (
                  <PriceItem key={index} {...service} />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-card-border hover-elevate transition-all duration-300" data-testid="card-pricing-threading">
            <CardHeader className="border-b border-card-border pb-6">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-center text-foreground">
                Threading
              </h3>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-1">
                {threadingServices.map((service, index) => (
                  <PriceItem key={index} {...service} />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-card-border hover-elevate transition-all duration-300" data-testid="card-pricing-facial">
            <CardHeader className="border-b border-card-border pb-6">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-center text-foreground">
                Facial
              </h3>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-1">
                {facialServices.map((service, index) => (
                  <PriceItem key={index} {...service} />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-card-border hover-elevate transition-all duration-300" data-testid="card-pricing-waxing">
            <CardHeader className="border-b border-card-border pb-6">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-center text-foreground">
                Waxing
              </h3>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-1">
                {waxingServices.map((service, index) => (
                  <PriceItem key={index} {...service} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
