import { ShoppingCart, User, Home, Package } from 'lucide-react';
import { getCart } from '../utils/storage';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar = ({ currentPage, onNavigate }: NavbarProps) => {
  const cart = getCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <Package className="w-8 h-8" style={{ color: '#276EF1' }} />
            <span className="text-xl" style={{ color: '#333333' }}>E-Commerce Store</span>
          </div>
          
          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('home')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                currentPage === 'home' ? 'bg-blue-50' : 'hover:bg-gray-50'
              }`}
              style={{ color: currentPage === 'home' ? '#276EF1' : '#333333' }}
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </button>
            
            <button
              onClick={() => onNavigate('products')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                currentPage === 'products' ? 'bg-blue-50' : 'hover:bg-gray-50'
              }`}
              style={{ color: currentPage === 'products' ? '#276EF1' : '#333333' }}
            >
              <Package className="w-5 h-5" />
              <span>Products</span>
            </button>
            
            <button
              onClick={() => onNavigate('cart')}
              className="relative flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 hover:bg-gray-50"
              style={{ color: currentPage === 'cart' ? '#276EF1' : '#333333' }}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Cart</span>
              {cartCount > 0 && (
                <span 
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs text-white"
                  style={{ backgroundColor: '#FFB860' }}
                >
                  {cartCount}
                </span>
              )}
            </button>
            
            <button
              onClick={() => onNavigate('admin')}
              className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 hover:bg-gray-50"
              style={{ color: '#333333' }}
            >
              <User className="w-5 h-5" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
