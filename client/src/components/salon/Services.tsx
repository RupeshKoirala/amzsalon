import { SectionDivider } from "./SectionDivider";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scissors, Sparkle, CircleDot } from "lucide-react";
import stylingCloseupImage from "@assets/generated_images/Professional_styling_close-up_61ec8433.png";

export function Services() {
  const services = [
    {
      icon: Scissors,
      title: "Hair Service",
      description: "At AMZ Salon, We deliver hair services that include some of the industry's latest trends. What we offer here are natural-looking hair designs, cut, coloring, highlights, treatments, extensions, as well as extension removal. Coloring services include highlights, lowlights, balayage, and regrowth touch-ups, and treatments for your looks. We are trained in advanced techniques for cutting and coloring to provide fresh, beautiful styles. We offer full hair service for men and women in Austin, Texas.",
      image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5bcd7b99b31ef59428313.png"
    },
    {
      icon: Sparkle,
      title: "Waxing Service",
      description: "We are specialized in waxing and skincare. We provide services from brow shaping to bikini waxes, and everything in between. We maintain high standards, pay attention to detail, and provide excellent customer service.",
      image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5bcd7b99b31a794428314.png"
    },
    {
      icon: CircleDot,
      title: "Threading",
      description: "Eyebrow threading is a routine of forming the eyebrows using a cotton string. The twisting action of the string traps the hair and lifts it out of the follicle. It's an exceptionally gentle and easy method for removing undesirable facial hair.",
      image: "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5bcd776bc366249c0a9ab.png"
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 bg-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionDivider text="Our Services" className="mb-8 md:mb-12" />
        
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-center text-foreground mb-8">
          HIGH QUALITY PREMIUM SERVICES
        </h2>
        
        {/* Featured Service Image */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl max-w-3xl mx-auto">
          <img 
            src={stylingCloseupImage} 
            alt="Professional hair styling in progress" 
            className="w-full h-80 md:h-96 object-cover object-center"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {services.map((service, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-xl border-card-border group"
              data-testid={`card-service-${index}`}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/90 mb-3">
                    <service.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    {service.title}
                  </h3>
                </div>
              </div>
              
              <CardContent className="p-6">
                <p className="text-sm md:text-base text-foreground/80 leading-relaxed line-clamp-6">
                  {service.description}
                </p>
              </CardContent>

              <CardFooter className="px-6 pb-6">
                <Button
                  variant="outline"
                  onClick={() => scrollToSection("pricing")}
                  className="w-full"
                  data-testid={`button-read-more-${index}`}
                >
                  View Pricing
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
