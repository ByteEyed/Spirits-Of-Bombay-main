import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const categories = [
  {
    name: 'Whiskey',
    priceRange: '₹200 - ₹19,000',
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=500&q=80',
    description: 'Premium single malts and blends',
    itemCount: '150+ brands',
    slug: 'whiskey'
  },
  {
    name: 'Rum',
    priceRange: '₹180 - ₹8,500',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=500&q=80',
    description: 'Dark, spiced, and white rums',
    itemCount: '80+ brands',
    slug: 'rum'
  },
  {
    name: 'Vodka',
    priceRange: '₹150 - ₹12,000',
    image: 'https://images.unsplash.com/photo-1581006852262-e07641db5d36?auto=format&fit=crop&w=500&q=80',
    description: 'Crystal clear premium vodkas',
    itemCount: '60+ brands',
    slug: 'vodka'
  },
  {
    name: 'Gin',
    priceRange: '₹220 - ₹6,500',
    image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=500&q=80',
    description: 'Botanical and artisanal gins',
    itemCount: '45+ brands',
    slug: 'gin'
  },
  {
    name: 'Beer',
    priceRange: '₹80 - ₹2,500',
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=500&q=80',
    description: 'Craft and premium beers',
    itemCount: '200+ brands',
    slug: 'beer'
  },
  {
    name: 'Wine',
    priceRange: '₹300 - ₹15,000',
    image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&w=500&q=80',
    description: 'Fine wines from around the world',
    itemCount: '120+ brands',
    slug: 'wine'
  }
];

const CategoryGrid = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Premium Categories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated selection of spirits from trusted vendors across Bombay
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link key={category.slug} to={`/category/${category.slug}`}>
              <Card className="card-product group overflow-hidden">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                    {category.itemCount}
                  </Badge>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Price Range</p>
                      <p className="text-lg font-semibold text-primary">
                        {category.priceRange}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-primary font-medium group-hover:underline">
                        Browse →
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;