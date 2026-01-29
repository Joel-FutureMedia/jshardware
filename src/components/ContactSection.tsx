import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "061 238 380",
      href: "tel:061238380",
    },
    {
      icon: Mail,
      label: "Email",
      value: "bianca@jshardwarenamibia.com",
      href: "mailto:bianca@jshardwarenamibia.com",
    },
    {
      icon: MapPin,
      label: "Address",
      value: "7 Wright Street, Southern Industrial Area, Windhoek",
      href: "https://maps.google.com/?q=7+Wright+Street+Southern+Industrial+Area+Windhoek",
    },
    {
      icon: Clock,
      label: "Hours",
      value: "Monday – Saturday",
      href: null,
    },
  ];

  return (
    <section id="contact" className="section-padding bg-muted/50">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Info Side */}
          <div className="opacity-0 animate-fade-in-left" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 mb-6">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">
                Get In Touch
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Let's Discuss Your{" "}
              <span className="text-red-gradient">Project</span>
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Whether you need consultation, product specifications, or professional 
              installation services, our team is ready to help bring your vision to life.
            </p>

            {/* Contact Cards */}
            <div className="space-y-4 mb-10">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-4 p-5 bg-background rounded-xl border border-border shadow-sm card-hover opacity-0 animate-fade-in-up ${
                    item.href ? "cursor-pointer" : ""
                  }`}
                  style={{ animationDelay: `${0.2 + index * 0.1}s`, animationFillMode: 'forwards' }}
                  onClick={() => item.href && window.open(item.href, "_blank")}
                >
                  <div className="w-12 h-12 rounded-lg red-gradient flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                    <p className="font-semibold text-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 opacity-0 animate-fade-in-up animation-delay-600" style={{ animationFillMode: 'forwards' }}>
              <span className="text-muted-foreground">Follow us:</span>
              <a
                href="https://www.facebook.com/jshardwarecc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:red-gradient transition-all group"
              >
                <Facebook className="w-5 h-5 text-muted-foreground group-hover:text-primary-foreground transition-colors" />
              </a>
              <a
                href="https://instagram.com/jshardware07"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:red-gradient transition-all group"
              >
                <Instagram className="w-5 h-5 text-muted-foreground group-hover:text-primary-foreground transition-colors" />
              </a>
            </div>
          </div>

          {/* CTA Card */}
          <div className="flex items-center justify-center opacity-0 animate-fade-in-right animation-delay-300" style={{ animationFillMode: 'forwards' }}>
            <div className="w-full max-w-md p-8 lg:p-10 bg-primary rounded-3xl text-center">
              <div className="w-20 h-20 red-gradient rounded-full flex items-center justify-center mx-auto mb-6 animate-float animate-pulse-glow">
                <Phone className="w-10 h-10 text-primary-foreground" />
              </div>
              
              <h3 className="text-2xl lg:text-3xl font-heading font-bold text-primary-foreground mb-4">
                Ready to Get Started?
              </h3>
              
              <p className="text-primary-foreground/70 mb-8 leading-relaxed">
                Call us now for a free consultation and quote on your hardware needs.
              </p>
              
              <a href="tel:061238380">
                <Button variant="hero" size="xl" className="w-full">
                  <Phone className="w-5 h-5" />
                  Call: 061 238 380
                </Button>
              </a>
              
              <p className="text-primary-foreground/50 text-sm mt-6">
                Or email us at{" "}
                <a
                  href="mailto:bianca@jshardwarenamibia.com"
                  className="text-accent hover:underline"
                >
                  bianca@jshardwarenamibia.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
