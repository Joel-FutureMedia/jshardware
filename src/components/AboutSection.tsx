import { Building2, Users, Clock, MapPin } from "lucide-react";

const AboutSection = () => {
  const stats = [
    { icon: Building2, value: "Professional", label: "Ironmongery Specialists" },
    { icon: Users, value: "Trusted", label: "By Industry Leaders" },
    { icon: Clock, value: "Mon-Sat", label: "Business Hours" },
    { icon: MapPin, value: "Windhoek", label: "Southern Industrial Area" },
  ];

  return (
    <section id="about" className="section-padding bg-muted/50">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="opacity-0 animate-fade-in-left" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 mb-6">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">
                About Us
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Your Trusted Partner in{" "}
              <span className="text-red-gradient">Architectural Hardware</span>
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              JS Hardware Namibia provides specialized ironmongery, access solutions, 
              and general hardware. We offer supply, installation, and consultancy 
              for professional and individual clients in Windhoek.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our focus is on quality service and specific architectural needs including 
              fire & escape doors, hospital doors, retail access systems, and automatic 
              door solutions from premium brands like dormakaba and Geze.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 p-6 bg-background rounded-xl border border-border shadow-sm">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">
                  7 Wright Street, Southern Industrial Area, Windhoek
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">Monday – Saturday</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-6 bg-background rounded-2xl border border-border shadow-sm card-hover group opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${0.2 + index * 0.1}s`, animationFillMode: 'forwards' }}
              >
                <div className="w-14 h-14 rounded-xl red-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-1">
                  {stat.value}
                </h3>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
