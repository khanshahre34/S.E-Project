import { useState } from 'react';
import { ArrowLeft, ShoppingCart, Minus, Plus } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailsPageProps {
  product: Product;
  allProducts: Product[];
  onNavigate: (page: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetailsPage = ({ 
  product, 
  allProducts, 
  onNavigate, 
  onAddToCart 
}: ProductDetailsPageProps) => {
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const relatedProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => onNavigate('products')}
          className="flex items-center gap-2 mb-8 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Products</span>
        </button>

        {/* Product Details */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-center">
              <div className="inline-block px-3 py-1 rounded-full text-sm mb-4 self-start" 
                   style={{ backgroundColor: '#FFB860', color: 'white' }}>
                {product.category}
              </div>
              
              <h1 className="text-4xl mb-4" style={{ color: '#333333' }}>
                {product.name}
              </h1>
              
              <p className="text-xl mb-6 text-gray-600">
                {product.description}
              </p>
              
              <div className="text-4xl mb-8" style={{ color: '#276EF1' }}>
                ${product.price.toFixed(2)}
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                  Quantity
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg flex items-center justify-center border-2 transition-colors"
                    style={{ borderColor: '#276EF1', color: '#276EF1' }}
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  
                  <span className="text-xl w-12 text-center" style={{ color: '#333333' }}>
                    {quantity}
                  </span>
                  
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-lg flex items-center justify-center border-2 transition-colors"
                    style={{ borderColor: '#276EF1', color: '#276EF1' }}
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="flex items-center justify-center gap-3 w-full py-4 rounded-lg text-white text-lg transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: addedToCart ? '#10b981' : '#276EF1' }}
              >
                <ShoppingCart className="w-6 h-6" />
                <span>{addedToCart ? 'Added to Cart!' : 'Add to Cart'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-3xl mb-8" style={{ color: '#333333' }}>
              Related Products
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                  onAddToCart={(p) => onAddToCart(p, 1)}
                  onViewDetails={(id) => window.location.hash = `#product-details/${id}`}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
