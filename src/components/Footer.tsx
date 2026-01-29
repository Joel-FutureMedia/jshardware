import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src={logo} 
                alt="JS Hardware Namibia" 
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="text-primary-foreground/70 leading-relaxed max-w-md mb-6">
              Your trusted partner for specialized ironmongery, access solutions, 
              and quality hardware in Windhoek and beyond.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/jshardwarecc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-charcoal-light flex items-center justify-center hover:red-gradient transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/jshardware07"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-charcoal-light flex items-center justify-center hover:red-gradient transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Products", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <a href="tel:061238380" className="text-primary-foreground/70 hover:text-accent transition-colors">
                  061 238 380
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <a href="mailto:bianca@jshardwarenamibia.com" className="text-primary-foreground/70 hover:text-accent transition-colors break-all">
                  bianca@jshardwarenamibia.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70">
                  7 Wright Street,<br />
                  Southern Industrial Area,<br />
                  Windhoek, Namibia
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-accent/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © {currentYear} JS Hardware Namibia. All rights reserved.
          </p>
          <p className="text-primary-foreground/50 text-sm">
            Open: Monday – Saturday
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
