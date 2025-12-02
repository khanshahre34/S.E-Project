import { ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (productId: string) => void;
}

export const ProductCard = ({ product, onAddToCart, onViewDetails }: ProductCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-200 hover:shadow-xl hover:scale-105 cursor-pointer">
      <div 
        className="aspect-square overflow-hidden"
        onClick={() => onViewDetails(product.id)}
      >
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-200 hover:scale-110"
        />
      </div>
      
      <div className="p-4">
        <div 
          onClick={() => onViewDetails(product.id)}
          className="mb-2"
        >
          <h3 className="text-lg mb-1" style={{ color: '#333333' }}>{product.name}</h3>
          <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl" style={{ color: '#276EF1' }}>
            ${product.price.toFixed(2)}
          </span>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white transition-all duration-200 hover:opacity-90"
            style={{ backgroundColor: '#276EF1' }}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};
