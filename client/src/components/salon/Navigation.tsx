import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const logoUrl = "https://assets.cdn.filesafe.space/irRIPLCsfElfITNti12E/media/66e5ea999127bcc4839252bb.png";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: "Home", id: "hero" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Pricing", id: "pricing" },
    { name: "Gallery", id: "gallery" },
    { name: "Stylists", id: "stylists" },
    { name: "Testimonials", id: "testimonials" },
    { name: "Booking", id: "booking" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <button
                onClick={() => scrollToSection("hero")}
                className="flex items-center gap-3 hover-elevate active-elevate-2 transition-all rounded-md px-2"
                data-testid="link-home"
              >
                <img 
                  src={logoUrl} 
                  alt="AMZ Salon" 
                  className="h-12 md:h-14 w-auto object-contain"
                />
                <span className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                  AMZ Salon
                </span>
              </button>
            </div>

            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="px-4 py-2 text-sm font-medium text-foreground hover-elevate active-elevate-2 rounded-md transition-all"
                  data-testid={`link-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <a
                href="tel:5122495267"
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                data-testid="link-phone"
              >
                (512) 249-5267
              </a>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-md hover-elevate active-elevate-2"
              data-testid="button-menu-toggle"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed right-0 top-20 bottom-0 w-64 bg-card border-l border-border shadow-xl">
            <div className="flex flex-col p-4 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="px-4 py-3 text-left text-sm font-medium text-foreground hover-elevate active-elevate-2 rounded-md transition-all"
                  data-testid={`mobile-link-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4 border-t border-border">
                <a
                  href="tel:5122495267"
                  className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-primary hover-elevate active-elevate-2 rounded-md"
                  data-testid="mobile-link-phone"
                >
                  <Phone className="w-4 h-4" />
                  (512) 249-5267
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
