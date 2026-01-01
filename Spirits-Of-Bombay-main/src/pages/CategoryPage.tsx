import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MapPin, Search, Filter } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const CategoryPage = () => {
  const { category } = useParams();
  const [location, setLocation] = useState('');
  const [showVendors, setShowVendors] = useState(false);

  const handleLocationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (location.trim()) {
      setShowVendors(true);
    }
  };

  const categoryData = {
    whiskey: {
      name: 'Whiskey',
      description: 'Premium single malts, blends, and rare collections',
      priceRange: '₹200 - ₹19,000',
      image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=800&q=80'
    },
    rum: {
      name: 'Rum',
      description: 'Dark, spiced, and white rums from around the world',
      priceRange: '₹180 - ₹8,500',
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80'
    },
    // Add other categories as needed
  };

  const currentCategory = categoryData[category as keyof typeof categoryData] || categoryData.whiskey;

  const nearbyVendors = [
    {
      id: 1,
      name: 'Premium Spirits Co.',
      distance: '1.2 km',
      rating: 4.8,
      deliveryTime: '30-45 min',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 2,
      name: 'Royal Liquor House',
      distance: '2.1 km',
      rating: 4.6,
      deliveryTime: '45-60 min',
      image: 'https://images.unsplash.com/photo-1504548903313-340aa37badc6?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 3,
      name: 'Heritage Wine & Spirits',
      distance: '3.5 km',
      rating: 4.9,
      deliveryTime: '60-75 min',
      image: 'https://images.unsplash.com/photo-1572448862527-d3c904757de6?auto=format&fit=crop&w=300&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Category Header */}
        <div className="relative h-64 rounded-xl overflow-hidden mb-8">
          <img 
            src={currentCategory.image} 
            alt={currentCategory.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 flex items-center">
            <div className="px-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {currentCategory.name}
              </h1>
              <p className="text-xl text-white/90 mb-4">
                {currentCategory.description}
              </p>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 inline-block">
                <span className="text-white font-semibold">
                  Price Range: {currentCategory.priceRange}
                </span>
              </div>
            </div>
          </div>
        </div>

        {!showVendors ? (
          /* Location Request */
          <div className="max-w-2xl mx-auto">
            <Card className="card-luxury text-center">
              <div className="p-8">
                <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                  <MapPin className="text-primary" size={32} />
                </div>
                
                <h2 className="text-2xl font-bold mb-4">Find Vendors Near You</h2>
                <p className="text-muted-foreground mb-8">
                  Enter your location to discover verified vendors offering {currentCategory.name.toLowerCase()} in your area
                </p>

                <form onSubmit={handleLocationSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="location" className="sr-only">Location</Label>
                    <Input
                      id="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="input-luxury text-center text-lg py-3"
                      placeholder="Enter your area, pincode, or landmark"
                      required
                    />
                  </div>
                  
                  <Button type="submit" className="btn-luxury w-full py-3">
                    <Search className="mr-2" size={20} />
                    Find Vendors
                  </Button>
                </form>

                <div className="mt-6 flex justify-center">
                  <Button 
                    variant="outline" 
                    className="btn-outline-luxury"
                    onClick={() => {
                      // Use geolocation
                      if (navigator.geolocation) {
                        navigator.geolocation.getCurrentPosition(() => {
                          setLocation('Current Location');
                          setShowVendors(true);
                        });
                      }
                    }}
                  >
                    <MapPin className="mr-2" size={16} />
                    Use Current Location
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        ) : (
          /* Vendor Selection */
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  Vendors near {location}
                </h2>
                <p className="text-muted-foreground">
                  {nearbyVendors.length} vendors found offering {currentCategory.name.toLowerCase()}
                </p>
              </div>
              
              <Button variant="outline" className="btn-outline-luxury">
                <Filter className="mr-2" size={16} />
                Filters
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {nearbyVendors.map((vendor) => (
                <Link key={vendor.id} to={`/vendor/${vendor.id}/${category}`}>
                  <Card className="card-product">
                    <div className="relative h-40 overflow-hidden rounded-t-lg">
                      <img 
                        src={vendor.image} 
                        alt={vendor.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                        ⭐ {vendor.rating}
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {vendor.name}
                      </h3>
                      
                      <div className="space-y-2">
                        <div className="flex items-center text-muted-foreground">
                          <MapPin size={16} className="mr-2" />
                          <span>{vendor.distance} away</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            Delivery: {vendor.deliveryTime}
                          </span>
                          <span className="text-primary font-semibold">
                            View Products →
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Change Location */}
            <div className="text-center mt-8">
              <Button 
                variant="outline" 
                className="btn-outline-luxury"
                onClick={() => {
                  setShowVendors(false);
                  setLocation('');
                }}
              >
                Change Location
              </Button>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CategoryPage;