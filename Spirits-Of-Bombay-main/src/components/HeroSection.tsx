import { Button } from '@/components/ui/button';
import { ArrowDown, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/80" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Logo centered above headline */}
        <div className="mb-8">
          <img 
            src="/lovable-uploads/6fc7d399-56bc-4a59-9040-2da4ceaeec20.png" 
            alt="Spirits of Bombay" 
            className="h-32 w-auto mx-auto mb-6 drop-shadow-lg"
          />
        </div>

        {/* Main headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="text-gradient">Premium Spirits</span>
          <br />
          <span className="text-foreground">Delivered to Your Door</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          Discover the finest collection of whiskeys, rums, vodkas, and more from verified vendors across Bombay. 
          Experience heritage, quality, and convenience like never before.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link to="/shop">
            <Button size="lg" className="btn-luxury px-8 py-4 text-lg">
              <ShoppingBag className="mr-2" size={20} />
              Explore Collection
            </Button>
          </Link>
          <Link to="/vendors">
            <Button variant="outline" size="lg" className="btn-outline-luxury px-8 py-4 text-lg">
              Become a Vendor
            </Button>
          </Link>
        </div>

        {/* Age verification notice */}
        <div className="glass-effect rounded-lg p-4 max-w-md mx-auto mb-8">
          <p className="text-sm text-muted-foreground">
            <span className="text-primary font-semibold">21+ Only</span> - Must be of legal drinking age to purchase
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="animate-bounce">
          <ArrowDown className="text-primary mx-auto" size={24} />
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl" />
    </section>
  );
};

export default HeroSection;