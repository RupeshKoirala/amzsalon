import { Button } from "@/components/ui/button";
import { ArrowRight, Facebook, Instagram } from "lucide-react";
import { SiTiktok } from "react-icons/si";
import heroImage from "@assets/generated_images/Luxury_salon_interior_hero_0da4e574.png";

export function Hero() {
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
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center blur-md scale-110"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/75 to-background/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_var(--tw-gradient-stops))] from-transparent via-primary/10 to-background/60" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 backdrop-blur-sm bg-background/20 rounded-3xl p-8 md:p-12 shadow-2xl border border-primary/10">
          <div className="flex items-center justify-center gap-6">
            <a
              href="https://www.facebook.com/p/AMZ-SALON-100063525071265/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/80 hover:text-primary transition-colors"
              data-testid="hero-link-facebook"
            >
              <Facebook className="w-6 h-6" />
            </a>
            <a
              href="https://www.instagram.com/amzsalonaustin/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/80 hover:text-primary transition-colors"
              data-testid="hero-link-instagram"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a
              href="https://www.tiktok.com/@amzsalon"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/80 hover:text-primary transition-colors"
              data-testid="hero-link-tiktok"
            >
              <SiTiktok className="w-6 h-6" />
            </a>
          </div>

          <div>
            <p className="text-lg md:text-xl lg:text-2xl font-bold text-foreground tracking-widest uppercase mb-2">
              Walk-in welcome for Threading
            </p>
            <p className="text-lg md:text-xl lg:text-2xl font-bold text-foreground">
              For other services call and make an appointment
            </p>
          </div>

          <div className="space-y-4">
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight drop-shadow-lg">
              <span className="block font-serif italic text-3xl md:text-4xl text-primary mb-4 drop-shadow-md">
                WELCOME To
              </span>
              AMZ Salon
            </h1>
            <p className="font-serif text-2xl md:text-3xl lg:text-4xl text-primary italic drop-shadow-md">
              Transform your looks with us!
            </p>
          </div>

          <p className="max-w-3xl mx-auto text-base md:text-lg lg:text-xl text-foreground leading-relaxed px-4 drop-shadow-sm">
            Our salon is a full service hair salon providing the best in hair designs, cuts, facial, 
            coloring, highlights, treatments, Brazilian blowout, eyebrows threading, waxing and body 
            wax located in 183 North Austin area. We create a look that expresses your unique style 
            and personality.
          </p>

          <p className="max-w-2xl mx-auto text-sm md:text-base text-foreground/90 leading-relaxed px-4 drop-shadow-sm">
            AMZ also provides facial treatments and massage services to satisfy your personal needs 
            at a reasonable price. Our dedicated and licensed staff will make sure you receive the 
            comfort and care you need.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <Button
              size="lg"
              onClick={() => scrollToSection("contact")}
              className="group text-base md:text-lg px-8 py-6 rounded-full"
              data-testid="button-contact-us"
            >
              Contact Us
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("services")}
              className="text-base md:text-lg px-8 py-6 rounded-full bg-background/50 backdrop-blur-sm"
              data-testid="button-view-services"
            >
              View Services
            </Button>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
