import handlesDisplay from "@/assets/handles-display.jpg";
import looxKitchen from "@/assets/loox-kitchen.jpg";
import doorHandle from "@/assets/door-handle.jpg";

const ProductsSection = () => {
  const products = [
    {
      image: handlesDisplay,
      title: "Door Handles",
      description: "Premium collection of designer door handles in chrome, brass, and matte finishes.",
      brands: ["CISA", "dormakaba"],
    },
    {
      image: looxKitchen,
      title: "LED Lighting",
      description: "LOOX5 intelligent lighting solutions for kitchens, wardrobes, and furniture.",
      brands: ["LOOX5", "Häfele"],
    },
    {
      image: doorHandle,
      title: "Modern Hardware",
      description: "Contemporary matte black and sleek designs for modern architectural projects.",
      brands: ["Premium Quality"],
    },
  ];

  return (
    <section id="products" className="section-padding bg-primary">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 mb-6 opacity-0 animate-fade-in-up" style={{ animationFillMode: 'forwards' }}>
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">
              Featured Products
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-6 opacity-0 animate-fade-in-up animation-delay-100" style={{ animationFillMode: 'forwards' }}>
            Quality Products from{" "}
            <span className="text-red-gradient">Leading Brands</span>
          </h2>
          
          <p className="text-primary-foreground/70 text-lg opacity-0 animate-fade-in-up animation-delay-200" style={{ animationFillMode: 'forwards' }}>
            We partner with world-renowned manufacturers to bring you the finest 
            hardware solutions for every project.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl bg-charcoal-light border border-accent/10 hover:border-accent/30 transition-all duration-500 opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${0.2 + index * 0.15}s`, animationFillMode: 'forwards' }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent opacity-60" />
                
                {/* Brands */}
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {product.brands.map((brand, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-semibold bg-accent/90 text-primary-foreground rounded-full"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-primary-foreground mb-2">
                  {product.title}
                </h3>
                <p className="text-primary-foreground/70 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Logos */}
        <div className="mt-16 pt-16 border-t border-accent/10">
          <p className="text-center text-primary-foreground/50 text-sm uppercase tracking-widest mb-8">
            Trusted Brands We Carry
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {["CISA", "dormakaba", "Geze", "LOOX5", "BBL", "Häfele"].map((brand, index) => (
              <span
                key={brand}
                className="text-2xl font-heading font-bold text-primary-foreground/40 hover:text-accent transition-colors cursor-default opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${0.5 + index * 0.1}s`, animationFillMode: 'forwards' }}
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
