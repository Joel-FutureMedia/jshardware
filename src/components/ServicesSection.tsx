import { DoorOpen, Settings, ShieldCheck, Users, Store, Wrench, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  const services = [
    {
      icon: DoorOpen,
      title: "Ironmongery",
      description: "Specializing in door hardware and ironmongery products for residential and commercial projects.",
    },
    {
      icon: Settings,
      title: "Access Solutions",
      description: "Supply and installation of automatic sliding, swing, and revolving doors. Brands: dormakaba, Geze.",
    },
    {
      icon: ShieldCheck,
      title: "Specialty Doors",
      description: "Fire & escape doors, hospital doors, and anti-bandit doors for maximum security.",
    },
    {
      icon: Users,
      title: "Consultancy",
      description: "Providing advice, specification assistance, and professional site services.",
    },
    {
      icon: Store,
      title: "Retail Solutions",
      description: "Innovative access and entry systems designed specifically for retail environments.",
    },
    {
      icon: Wrench,
      title: "Hardware",
      description: "A wide variety of quality hardware supplies for all your construction needs.",
    },
  ];

  return (
    <section id="services" className="section-padding bg-background">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 mb-6 opacity-0 animate-fade-in-up" style={{ animationFillMode: 'forwards' }}>
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">
              Our Services
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6 opacity-0 animate-fade-in-up animation-delay-100" style={{ animationFillMode: 'forwards' }}>
            Complete Hardware{" "}
            <span className="text-red-gradient">Solutions</span>
          </h2>
          
          <p className="text-muted-foreground text-lg opacity-0 animate-fade-in-up animation-delay-200" style={{ animationFillMode: 'forwards' }}>
            From consultation to installation, we provide end-to-end services 
            for all your architectural hardware needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-muted/30 rounded-2xl border border-border hover:border-accent/50 hover:bg-background transition-all duration-500 card-hover opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${0.1 + index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:red-gradient transition-all duration-500">
                <service.icon className="w-8 h-8 text-accent group-hover:text-primary-foreground transition-colors" />
              </div>
              
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed mb-4">
                {service.description}
              </p>
              
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 opacity-0 animate-fade-in-up animation-delay-600" style={{ animationFillMode: 'forwards' }}>
          <a href="tel:061238380">
            <Button variant="brand" size="xl">
              Get a Free Consultation
              <ArrowRight className="w-5 h-5" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
