import { Facebook, Instagram } from "lucide-react";
import { SiTiktok } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
              AMZ Salon
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Transform your looks with us! Full service hair salon in North Austin 
              providing premium hair, threading, and waxing services.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById("about");
                    element?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-primary transition-colors"
                  data-testid="footer-link-about"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById("services");
                    element?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-primary transition-colors"
                  data-testid="footer-link-services"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById("pricing");
                    element?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-primary transition-colors"
                  data-testid="footer-link-pricing"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById("contact");
                    element?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-primary transition-colors"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Info</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <a
                  href="mailto:salonamzaustin@gmail.com"
                  className="hover:text-primary transition-colors"
                  data-testid="footer-link-email"
                >
                  salonamzaustin@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="tel:5125507601"
                  className="hover:text-primary transition-colors"
                  data-testid="footer-link-phone-1"
                >
                  (512) 550-7601
                </a>
              </p>
              <p>
                <a
                  href="tel:5122495267"
                  className="hover:text-primary transition-colors"
                  data-testid="footer-link-phone-2"
                >
                  (512) 249-5267
                </a>
              </p>
              <p data-testid="text-address">12518 Research Boulevard<br />Austin, TX 78759</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/p/AMZ-SALON-100063525071265/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/amzsalonaustin/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@amzsalon"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-tiktok"
              >
                <SiTiktok className="w-5 h-5" />
              </a>
            </div>

            <div className="text-sm text-muted-foreground text-center">
              <p>
                © {new Date().getFullYear()} AMZ Salon Austin. All rights reserved.
              </p>
              <p className="mt-1">
                Designed by{" "}
                <a
                  href="https://projectelevate.biz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  data-testid="link-designer"
                >
                  ProjectElevateBiz
                </a>
              </p>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <a
                href="#"
                className="hover:text-primary transition-colors"
                data-testid="link-privacy-policy"
              >
                Privacy Policy
              </a>
              <span>|</span>
              <a
                href="#"
                className="hover:text-primary transition-colors"
                data-testid="link-terms-of-service"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
