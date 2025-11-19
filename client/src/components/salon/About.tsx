import { SectionDivider } from "./SectionDivider";
import { Scissors, Sparkles, Droplets } from "lucide-react";
import { Card } from "@/components/ui/card";
import waitingAreaImage from "@assets/generated_images/Elegant_salon_waiting_area_b03dfb0b.png";
import productDisplayImage from "@assets/generated_images/Premium_product_display_36aa5cb6.png";

const aboutImageUrl = "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5b91dd4ebe7c705e23831.png";

export function About() {
  const features = [
    {
      icon: Scissors,
      title: "Professional Tools",
      description: "State-of-the-art equipment for exceptional results"
    },
    {
      icon: Sparkles,
      title: "Quality Products",
      description: "Premium brands for superior hair and skin care"
    },
    {
      icon: Droplets,
      title: "Hair Washing",
      description: "Relaxing wash experience with luxury products"
    }
  ];

  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider text="ABOUT US" className="mb-12 md:mb-16" />
        
        {/* Hero Image Section */}
        <div className="mb-16 rounded-2xl overflow-hidden shadow-2xl">
          <img 
            src={aboutImageUrl} 
            alt="AMZ Salon professional services" 
            className="w-full h-64 md:h-96 object-cover object-center"
          />
        </div>
        
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Your Trusted Hair Transformation Destination
          </h2>
          <p className="max-w-3xl mx-auto text-base md:text-lg text-foreground/80 leading-relaxed">
            What sets us apart is our unwavering commitment to quality and service. Our skilled 
            stylists are not only experts in their craft but also genuinely care about your comfort 
            and satisfaction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8 mb-16 justify-items-center">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-8 text-center hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-lg border-card-border"
              data-testid={`card-feature-${index}`}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/10 mb-6">
                <feature.icon className="w-8 h-8 md:w-10 md:h-10 text-primary" />
              </div>
              <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
        
        {/* Salon Atmosphere Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
          <div className="rounded-xl overflow-hidden shadow-lg hover-elevate active-elevate-2 transition-all">
            <img 
              src={waitingAreaImage} 
              alt="Elegant salon waiting area" 
              className="w-full h-80 object-cover object-center"
            />
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg hover-elevate active-elevate-2 transition-all">
            <img 
              src={productDisplayImage} 
              alt="Premium hair care products" 
              className="w-full h-80 object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
