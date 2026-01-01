import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Star, Clock, Phone, Plus, Minus, ShoppingCart, Filter } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const VendorPage = () => {
  const { vendorId, category } = useParams();
  const [priceRange, setPriceRange] = useState([200, 10000]);
  const [sortBy, setSortBy] = useState('popular');
  const [cartItems, setCartItems] = useState<{[key: string]: number}>({});

  const vendorData = {
    name: 'Premium Spirits Co.',
    rating: 4.8,
    reviews: 324,
    distance: '1.2 km',
    deliveryTime: '30-45 min',
    phone: '+91 98765 43210',
    address: 'Shop 15, Mumbai Central, Mumbai',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80'
  };

  const products = [
    {
      id: 1,
      name: 'Johnnie Walker Black Label',
      brand: 'Johnnie Walker',
      size: '750ml',
      price: 2850,
      originalPrice: 3200,
      stock: 15,
      image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=300&q=80',
      description: '12 years blended Scotch whisky'
    },
    {
      id: 2,
      name: 'Glenfiddich 12 Year Old',
      brand: 'Glenfiddich',
      size: '750ml',
      price: 4500,
      originalPrice: 4800,
      stock: 8,
      image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=300&q=80',
      description: 'Single malt Scotch whisky'
    },
    {
      id: 3,
      name: 'Royal Challenge',
      brand: 'Royal Challenge',
      size: '750ml',
      price: 1200,
      originalPrice: 1350,
      stock: 25,
      image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=300&q=80',
      description: 'Premium Indian whisky'
    }
  ];

  const recommendations = [
    {
      id: 4,
      name: 'Premium Whisky Stones Set',
      price: 450,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=300&q=80',
      type: 'Accessory'
    },
    {
      id: 5,
      name: 'Chivas Regal 12 Year',
      price: 3200,
      image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=300&q=80',
      type: 'Similar Product'
    }
  ];

  const updateCart = (productId: number, change: number) => {
    setCartItems(prev => ({
      ...prev,
      [productId]: Math.max(0, (prev[productId] || 0) + change)
    }));
  };

  const addToCart = (productId: number) => {
    updateCart(productId, 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Vendor Header */}
        <Card className="card-luxury mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            <div className="w-24 h-24 rounded-lg overflow-hidden">
              <img 
                src={vendorData.image} 
                alt={vendorData.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h1 className="text-2xl font-bold">{vendorData.name}</h1>
                <Badge className="bg-success text-success-foreground">Verified</Badge>
              </div>
              
              <div className="flex items-center space-x-4 text-muted-foreground mb-2">
                <div className="flex items-center">
                  <Star className="text-primary mr-1" size={16} />
                  <span>{vendorData.rating} ({vendorData.reviews} reviews)</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="mr-1" size={16} />
                  <span>{vendorData.distance}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="mr-1" size={16} />
                  <span>{vendorData.deliveryTime}</span>
                </div>
              </div>
              
              <p className="text-muted-foreground">{vendorData.address}</p>
            </div>
            
            <div className="flex flex-col space-y-2">
              <Button variant="outline" className="btn-outline-luxury">
                <Phone className="mr-2" size={16} />
                Contact
              </Button>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="card-luxury">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <Filter className="mr-2" size={20} />
                  <h3 className="text-lg font-semibold">Filters</h3>
                </div>
                
                <div className="space-y-6">
                  {/* Price Range */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                    </label>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={15000}
                      min={200}
                      step={100}
                      className="mb-2"
                    />
                  </div>
                  
                  {/* Sort By */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Sort By</label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="input-luxury">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="popular">Most Popular</SelectItem>
                        <SelectItem value="price-low">Price: Low to High</SelectItem>
                        <SelectItem value="price-high">Price: High to Low</SelectItem>
                        <SelectItem value="rating">Highest Rated</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">
                {category?.charAt(0).toUpperCase() + category?.slice(1)} Products
              </h2>
              <p className="text-muted-foreground">
                {products.length} products available
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
              {products.map((product) => (
                <Card key={product.id} className="card-product">
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.originalPrice > product.price && (
                      <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground">
                        Save ₹{product.originalPrice - product.price}
                      </Badge>
                    )}
                    <Badge className="absolute top-4 right-4 bg-success text-success-foreground">
                      {product.stock} in stock
                    </Badge>
                  </div>
                  
                  <div className="p-4">
                    <div className="mb-2">
                      <p className="text-sm text-muted-foreground">{product.brand}</p>
                      <h3 className="font-semibold text-lg">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.description}</p>
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                        {product.originalPrice > product.price && (
                          <span className="text-muted-foreground line-through">₹{product.originalPrice}</span>
                        )}
                      </div>
                      <Badge variant="outline">{product.size}</Badge>
                    </div>
                    
                    {cartItems[product.id] > 0 ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => updateCart(product.id, -1)}
                          >
                            <Minus size={16} />
                          </Button>
                          <span className="px-3 py-1 bg-muted rounded">
                            {cartItems[product.id]}
                          </span>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => updateCart(product.id, 1)}
                          >
                            <Plus size={16} />
                          </Button>
                        </div>
                        <Button className="btn-luxury" disabled>
                          In Cart
                        </Button>
                      </div>
                    ) : (
                      <Button 
                        className="btn-luxury w-full"
                        onClick={() => addToCart(product.id)}
                      >
                        <ShoppingCart className="mr-2" size={16} />
                        Add to Cart
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>

            {/* Recommendations */}
            <div>
              <h3 className="text-xl font-bold mb-4">Recommended for You</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recommendations.map((item) => (
                  <Card key={item.id} className="card-product">
                    <div className="flex items-center space-x-4">
                      <div className="w-20 h-20 overflow-hidden rounded-lg">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <Badge variant="outline" className="mb-2">{item.type}</Badge>
                        <h4 className="font-semibold mb-1">{item.name}</h4>
                        <p className="text-primary font-bold">₹{item.price}</p>
                      </div>
                      <Button size="sm" variant="outline">
                        <Plus size={16} />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default VendorPage;