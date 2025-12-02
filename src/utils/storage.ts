import { Product, CartItem, Order } from '../types';

// Initialize default products
const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Laptop',
    category: 'Electronics',
    description: 'High-performance laptop with stunning display and powerful processor for professionals and creators.',
    price: 1299.99,
    image_url: 'https://images.unsplash.com/photo-1758980034610-e6455de8f323?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlbGVjdHJvbmljcyUyMGxhcHRvcHxlbnwxfHx8fDE3NjI2NjY1NjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Wireless Headphones',
    category: 'Audio',
    description: 'Premium wireless headphones with noise cancellation and superior sound quality for music lovers.',
    price: 299.99,
    image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXN8ZW58MXx8fHwxNzYyNjU1OTQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Smartphone Pro',
    category: 'Mobile',
    description: 'Latest smartphone with advanced camera system and lightning-fast performance.',
    price: 999.99,
    image_url: 'https://images.unsplash.com/photo-1741061963569-9d0ef54d10d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlJTIwcGhvbmV8ZW58MXx8fHwxNzYyNjg5MDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    created_at: new Date().toISOString()
  },
  {
    id: '4',
    name: 'Smart Watch',
    category: 'Wearables',
    description: 'Feature-packed smartwatch with health tracking and seamless connectivity.',
    price: 399.99,
    image_url: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHdhdGNofGVufDF8fHx8MTc2MjYwMzExMHww&ixlib=rb-4.1.0&q=80&w=1080',
    created_at: new Date().toISOString()
  },
  {
    id: '5',
    name: 'Professional Camera',
    category: 'Photography',
    description: 'High-resolution camera with advanced features for photography enthusiasts.',
    price: 1899.99,
    image_url: 'https://images.unsplash.com/photo-1579535984712-92fffbbaa266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjI1OTM0MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    created_at: new Date().toISOString()
  },
  {
    id: '6',
    name: 'Gaming Console',
    category: 'Gaming',
    description: 'Next-generation gaming console with immersive graphics and exclusive titles.',
    price: 499.99,
    image_url: 'https://images.unsplash.com/photo-1604846887565-640d2f52d564?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb25zb2xlfGVufDF8fHx8MTc2MjYyNjA5OXww&ixlib=rb-4.1.0&q=80&w=1080',
    created_at: new Date().toISOString()
  },
  {
    id: '7',
    name: 'Tablet Pro',
    category: 'Tablets',
    description: 'Powerful tablet with stunning display perfect for work and entertainment.',
    price: 799.99,
    image_url: 'https://images.unsplash.com/photo-1714071803623-9594e3b77862?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWJsZXQlMjBkZXZpY2V8ZW58MXx8fHwxNzYyNjcxMTQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    created_at: new Date().toISOString()
  },
  {
    id: '8',
    name: 'Bluetooth Speaker',
    category: 'Audio',
    description: 'Portable speaker with powerful sound and long battery life for music on the go.',
    price: 149.99,
    image_url: 'https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBzcGVha2VyfGVufDF8fHx8MTc2MjY5NjM1MHww&ixlib=rb-4.1.0&q=80&w=1080',
    created_at: new Date().toISOString()
  }
];

export const initializeStorage = () => {
  if (!localStorage.getItem('products')) {
    localStorage.setItem('products', JSON.stringify(defaultProducts));
  }
  if (!localStorage.getItem('cart')) {
    localStorage.setItem('cart', JSON.stringify([]));
  }
  if (!localStorage.getItem('orders')) {
    localStorage.setItem('orders', JSON.stringify([]));
  }
};

// Products
export const getProducts = (): Product[] => {
  const products = localStorage.getItem('products');
  return products ? JSON.parse(products) : [];
};

export const getProduct = (id: string): Product | undefined => {
  const products = getProducts();
  return products.find(p => p.id === id);
};

export const addProduct = (product: Omit<Product, 'id' | 'created_at'>): Product => {
  const products = getProducts();
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
    created_at: new Date().toISOString()
  };
  products.push(newProduct);
  localStorage.setItem('products', JSON.stringify(products));
  return newProduct;
};

export const updateProduct = (id: string, updates: Partial<Product>): void => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products[index] = { ...products[index], ...updates };
    localStorage.setItem('products', JSON.stringify(products));
  }
};

export const deleteProduct = (id: string): void => {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== id);
  localStorage.setItem('products', JSON.stringify(filtered));
};

// Cart
export const getCart = (): CartItem[] => {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
};

export const addToCart = (product: Product, quantity: number = 1): void => {
  const cart = getCart();
  const existingIndex = cart.findIndex(item => item.product.id === product.id);
  
  if (existingIndex !== -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({ product, quantity });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
};

export const updateCartQuantity = (productId: string, quantity: number): void => {
  const cart = getCart();
  const index = cart.findIndex(item => item.product.id === productId);
  
  if (index !== -1) {
    if (quantity <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].quantity = quantity;
    }
    localStorage.setItem('cart', JSON.stringify(cart));
  }
};

export const removeFromCart = (productId: string): void => {
  const cart = getCart();
  const filtered = cart.filter(item => item.product.id !== productId);
  localStorage.setItem('cart', JSON.stringify(filtered));
};

export const clearCart = (): void => {
  localStorage.setItem('cart', JSON.stringify([]));
};

// Orders
export const getOrders = (): Order[] => {
  const orders = localStorage.getItem('orders');
  return orders ? JSON.parse(orders) : [];
};

export const createOrder = (
  customerName: string,
  customerEmail: string,
  customerPhone: string
): Order => {
  const cart = getCart();
  const items: OrderItem[] = cart.map(item => ({
    product_id: item.product.id,
    product_name: item.product.name,
    quantity: item.quantity,
    subtotal: item.product.price * item.quantity
  }));
  
  const total = items.reduce((sum, item) => sum + item.subtotal, 0);
  
  const order: Order = {
    order_id: Date.now().toString(),
    customer_name: customerName,
    customer_email: customerEmail,
    customer_phone: customerPhone,
    total_amount: total,
    items,
    created_at: new Date().toISOString()
  };
  
  const orders = getOrders();
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
  
  clearCart();
  return order;
};

// Admin
export const checkAdminAuth = (username: string, password: string): boolean => {
  return username === 'admin' && password === 'admin123';
};

export const isAdminLoggedIn = (): boolean => {
  return localStorage.getItem('adminLoggedIn') === 'true';
};

export const loginAdmin = (): void => {
  localStorage.setItem('adminLoggedIn', 'true');
};

export const logoutAdmin = (): void => {
  localStorage.removeItem('adminLoggedIn');
};
