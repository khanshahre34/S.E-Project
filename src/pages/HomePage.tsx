import { ArrowRight, Laptop, Headphones, Smartphone, Watch } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  products: Product[];
  onNavigate: (page: string, id?: string) => void;
  onAddToCart: (product: Product) => void;
}

export const HomePage = ({ products, onNavigate, onAddToCart }: HomePageProps) => {
  const categories = [
    { name: 'Electronics', icon: Laptop, color: '#276EF1' },
    { name: 'Audio', icon: Headphones, color: '#FFB860' },
    { name: 'Mobile', icon: Smartphone, color: '#276EF1' },
    { name: 'Wearables', icon: Watch, color: '#FFB860' },
  ];

  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section 
        className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{ backgroundColor: '#276EF1' }}
      >
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-6 animate-fade-in">
            Your Online Shopping Starts Here
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            A simple and clean e-commerce store for quick and easy shopping.
          </p>
          <button
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg text-white transition-all duration-200 hover:opacity-90 shadow-lg"
            style={{ backgroundColor: '#FFB860' }}
          >
            <span className="text-lg">Shop Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        
        {/* Floating animation elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full animate-float-delayed"></div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl text-center mb-12" style={{ color: '#333333' }}>
            Shop by Category
          </h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <button
                  key={index}
                  onClick={() => onNavigate('products')}
                  className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-200 hover:scale-105"
                >
                  <div className="flex flex-col items-center gap-3">
                    <Icon className="w-12 h-12" style={{ color: category.color }} />
                    <span className="text-lg" style={{ color: '#333333' }}>
                      {category.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl text-center mb-12" style={{ color: '#333333' }}>
            Featured Products
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onViewDetails={(id) => onNavigate('product-details', id)}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('products')}
              className="px-8 py-3 rounded-lg text-white transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: '#276EF1' }}
            >
              View All Products
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-30px);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
