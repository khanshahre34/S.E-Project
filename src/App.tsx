import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AdminPage } from './pages/AdminPage';
import { Product, CartItem, Order } from './types';
import {
  initializeStorage,
  getProducts,
  getProduct,
  addProduct,
  updateProduct,
  deleteProduct,
  getCart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  getOrders,
  createOrder,
  checkAdminAuth,
  isAdminLoggedIn,
  loginAdmin,
  logoutAdmin
} from './utils/storage';
import { Toaster, toast } from 'sonner@2.0.3';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);

  // Initialize storage and load data
  useEffect(() => {
    initializeStorage();
    loadData();
    
    // Handle hash-based routing
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash.startsWith('product-details/')) {
        const productId = hash.split('/')[1];
        setSelectedProductId(productId);
        setCurrentPage('product-details');
      } else if (hash) {
        setCurrentPage(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const loadData = () => {
    setProducts(getProducts());
    setCart(getCart());
    setOrders(getOrders());
    setAdminLoggedIn(isAdminLoggedIn());
  };

  const handleNavigate = (page: string, id?: string) => {
    setCurrentPage(page);
    if (page === 'product-details' && id) {
      setSelectedProductId(id);
      window.location.hash = `product-details/${id}`;
    } else {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    loadData(); // Refresh data on navigation
  };

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    addToCart(product, quantity);
    setCart(getCart());
    toast.success(`${product.name} added to cart!`);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    updateCartQuantity(productId, quantity);
    setCart(getCart());
  };

  const handleRemoveFromCart = (productId: string) => {
    removeFromCart(productId);
    setCart(getCart());
    toast.success('Item removed from cart');
  };

  const handlePlaceOrder = (name: string, email: string, phone: string) => {
    createOrder(name, email, phone);
    setCart(getCart());
    setOrders(getOrders());
    toast.success('Order placed successfully!');
  };

  const handleAdminLogin = (username: string, password: string): boolean => {
    const success = checkAdminAuth(username, password);
    if (success) {
      loginAdmin();
      setAdminLoggedIn(true);
      toast.success('Welcome, Admin!');
    }
    return success;
  };

  const handleAdminLogout = () => {
    logoutAdmin();
    setAdminLoggedIn(false);
    handleNavigate('home');
    toast.success('Logged out successfully');
  };

  const handleAddProduct = (product: Omit<Product, 'id' | 'created_at'>) => {
    addProduct(product);
    setProducts(getProducts());
    toast.success('Product added successfully!');
  };

  const handleUpdateProduct = (id: string, updates: Partial<Product>) => {
    updateProduct(id, updates);
    setProducts(getProducts());
    toast.success('Product updated successfully!');
  };

  const handleDeleteProduct = (id: string) => {
    deleteProduct(id);
    setProducts(getProducts());
    toast.success('Product deleted successfully');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            products={products}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        );
      
      case 'products':
        return (
          <ProductsPage
            products={products}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        );
      
      case 'product-details':
        const product = selectedProductId ? getProduct(selectedProductId) : null;
        return product ? (
          <ProductDetailsPage
            product={product}
            allProducts={products}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <div className="min-h-screen flex items-center justify-center">
            <p className="text-xl text-gray-500">Product not found</p>
          </div>
        );
      
      case 'cart':
        return (
          <CartPage
            cart={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveFromCart}
            onNavigate={handleNavigate}
          />
        );
      
      case 'checkout':
        return (
          <CheckoutPage
            cart={cart}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={handleNavigate}
          />
        );
      
      case 'admin':
        return (
          <AdminPage
            isLoggedIn={adminLoggedIn}
            products={products}
            orders={orders}
            onLogin={handleAdminLogin}
            onLogout={handleAdminLogout}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
          />
        );
      
      default:
        return (
          <HomePage
            products={products}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-right" richColors />
      
      {currentPage !== 'admin' && (
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      )}
      
      <main>
        {renderPage()}
      </main>
      
      {currentPage !== 'admin' && <Footer />}
    </div>
  );
}
