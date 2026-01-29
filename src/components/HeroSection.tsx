import { Button } from "@/components/ui/button";
import { Phone, ArrowRight, Shield, Award, Wrench } from "lucide-react";
import mainBackground from "@/assets/main-background.jpg";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Ken Burns effect */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img
          src={mainBackground}
          alt="JS Hardware Namibia team"
          className="w-full h-full object-cover animate-ken-burns"
        />
      </div>

      {/* Animated Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 border border-accent/30 rounded-full animate-float opacity-50" />
      <div className="absolute bottom-32 left-10 w-20 h-20 border border-accent/20 rounded-full animate-float animation-delay-300 opacity-40" />
      <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-accent rounded-full animate-pulse-glow" />
      <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-accent/60 rounded-full animate-float animation-delay-500" />
      <div className="absolute bottom-1/4 right-1/3 w-16 h-16 border border-accent/20 rotate-45 animate-spin-slow opacity-30" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div 
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/40 bg-charcoal/40 backdrop-blur-sm mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Award className="w-4 h-4 text-accent animate-pulse" />
            <span className="text-primary-foreground/90 text-sm font-medium">
              Quality Products and Services
            </span>
          </div>

          {/* Main Heading with staggered word animation */}
          <h1 
            className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-primary-foreground mb-6 transition-all duration-700 delay-150 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="inline-block animate-text-reveal">Your </span>
            <span className="inline-block animate-text-reveal animation-delay-100">Trusted </span>
            <span className="inline-block text-red-gradient animate-text-reveal animation-delay-200 hover:scale-110 transition-transform cursor-default">Hardware</span>
            <br />
            <span className="inline-block animate-text-reveal animation-delay-300">Partner </span>
            <span className="inline-block animate-text-reveal animation-delay-400">in </span>
            <span className="inline-block animate-text-reveal animation-delay-500">Namibia</span>
          </h1>

          {/* Subheading with typewriter-like reveal */}
          <p 
            className={`text-lg sm:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Specialized ironmongery, automatic access systems, and professional
            consultancy for architectural excellence in Windhoek and beyond.
          </p>

          {/* CTA Buttons with hover effects */}
          <div 
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <a href="tel:061238380" className="group">
              <Button variant="hero" size="xl" className="animate-shimmer hover:animate-none">
                <Phone className="w-5 h-5 group-hover:animate-wiggle" />
                Call Now: 061 238 380
              </Button>
            </a>
            <a href="#services" className="group">
              <Button variant="heroOutline" size="xl" className="hover:scale-105 transition-transform">
                Explore Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
          </div>

          {/* Trust Indicators with staggered animation */}
          <div 
            className={`grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto transition-all duration-700 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="flex items-center justify-center gap-3 text-primary-foreground/80 group hover:scale-105 transition-transform cursor-default">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                <Shield className="w-6 h-6 text-accent group-hover:animate-bounce" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-primary-foreground">Quality Assured</p>
                <p className="text-sm text-primary-foreground/60">Premium Brands</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 text-primary-foreground/80 group hover:scale-105 transition-transform cursor-default">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                <Wrench className="w-6 h-6 text-accent group-hover:animate-spin" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-primary-foreground">Expert Install</p>
                <p className="text-sm text-primary-foreground/60">Professional Service</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 text-primary-foreground/80 group hover:scale-105 transition-transform cursor-default">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                <Award className="w-6 h-6 text-accent group-hover:animate-pulse" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-primary-foreground">Trusted Partner</p>
                <p className="text-sm text-primary-foreground/60">CISA · dormakaba · Geze</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator with bounce */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-700 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <a href="#about" className="flex flex-col items-center gap-2 text-primary-foreground/60 hover:text-accent transition-colors group">
          <span className="text-xs uppercase tracking-widest group-hover:tracking-[0.3em] transition-all">Scroll</span>
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2 group-hover:border-accent transition-colors">
            <div className="w-1 h-2 bg-current rounded-full animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
