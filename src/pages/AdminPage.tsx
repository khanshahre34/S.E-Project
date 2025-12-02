import { useState, useEffect } from 'react';
import { 
  Lock, 
  LogOut, 
  Plus, 
  Edit, 
  Trash2, 
  Package, 
  ShoppingBag,
  DollarSign,
  TrendingUp
} from 'lucide-react';
import { Product, Order } from '../types';

interface AdminPageProps {
  isLoggedIn: boolean;
  products: Product[];
  orders: Order[];
  onLogin: (username: string, password: string) => boolean;
  onLogout: () => void;
  onAddProduct: (product: Omit<Product, 'id' | 'created_at'>) => void;
  onUpdateProduct: (id: string, updates: Partial<Product>) => void;
  onDeleteProduct: (id: string) => void;
}

export const AdminPage = ({
  isLoggedIn,
  products,
  orders,
  onLogin,
  onLogout,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct
}: AdminPageProps) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders'>('dashboard');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    image_url: ''
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onLogin(username, password);
    if (!success) {
      setLoginError('Invalid username or password');
    }
  };

  const handleSubmitProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const productData = {
      name: productForm.name,
      category: productForm.category,
      description: productForm.description,
      price: parseFloat(productForm.price),
      image_url: productForm.image_url
    };

    if (editingProduct) {
      onUpdateProduct(editingProduct.id, productData);
      setEditingProduct(null);
    } else {
      onAddProduct(productData);
    }

    setProductForm({ name: '', category: '', description: '', price: '', image_url: '' });
    setShowAddModal(false);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      category: product.category,
      description: product.description,
      price: product.price.toString(),
      image_url: product.image_url
    });
    setShowAddModal(true);
  };

  const totalRevenue = orders.reduce((sum, order) => sum + order.total_amount, 0);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
          <div className="flex items-center justify-center mb-6">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#276EF1' }}
            >
              <Lock className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-3xl text-center mb-2" style={{ color: '#333333' }}>
            Admin Login
          </h1>
          <p className="text-center text-gray-600 mb-6">
            Enter your credentials to access the admin panel
          </p>

          {loginError && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition-all"
                placeholder="admin"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition-all"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg text-white transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: '#276EF1' }}
            >
              Sign In
            </button>
          </form>

          <p className="text-sm text-center text-gray-500 mt-4">
            Demo credentials: admin / admin123
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 min-h-screen shadow-lg" style={{ backgroundColor: '#333333' }}>
          <div className="p-6">
            <h2 className="text-xl text-white mb-8">Admin Dashboard</h2>
            
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === 'dashboard' ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/5'
                }`}
              >
                <TrendingUp className="w-5 h-5" />
                <span>Dashboard</span>
              </button>

              <button
                onClick={() => setActiveTab('products')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === 'products' ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/5'
                }`}
              >
                <Package className="w-5 h-5" />
                <span>Products</span>
              </button>

              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === 'orders' ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/5'
                }`}
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Orders</span>
              </button>

              <button
                onClick={onLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/5 transition-all mt-8"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {activeTab === 'dashboard' && (
            <div>
              <h1 className="text-3xl mb-8" style={{ color: '#333333' }}>
                Dashboard Overview
              </h1>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center" 
                         style={{ backgroundColor: '#276EF1' }}>
                      <Package className="w-6 h-6 text-white" />
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-sm text-gray-600 mb-1">Total Products</p>
                  <p className="text-3xl" style={{ color: '#333333' }}>{products.length}</p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center" 
                         style={{ backgroundColor: '#FFB860' }}>
                      <ShoppingBag className="w-6 h-6 text-white" />
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-sm text-gray-600 mb-1">Total Orders</p>
                  <p className="text-3xl" style={{ color: '#333333' }}>{orders.length}</p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center" 
                         style={{ backgroundColor: '#10b981' }}>
                      <DollarSign className="w-6 h-6 text-white" />
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
                  <p className="text-3xl" style={{ color: '#333333' }}>
                    ${totalRevenue.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl mb-4" style={{ color: '#333333' }}>
                  Recent Orders
                </h2>
                {orders.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4">Order ID</th>
                          <th className="text-left py-3 px-4">Customer</th>
                          <th className="text-left py-3 px-4">Email</th>
                          <th className="text-right py-3 px-4">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(-5).reverse().map((order) => (
                          <tr key={order.order_id} className="border-b hover:bg-gray-50">
                            <td className="py-3 px-4">#{order.order_id}</td>
                            <td className="py-3 px-4">{order.customer_name}</td>
                            <td className="py-3 px-4">{order.customer_email}</td>
                            <td className="py-3 px-4 text-right" style={{ color: '#276EF1' }}>
                              ${order.total_amount.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No orders yet</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl" style={{ color: '#333333' }}>
                  Products Management
                </h1>
                <button
                  onClick={() => {
                    setEditingProduct(null);
                    setProductForm({ name: '', category: '', description: '', price: '', image_url: '' });
                    setShowAddModal(true);
                  }}
                  className="flex items-center gap-2 px-6 py-3 rounded-lg text-white transition-all duration-200 hover:opacity-90"
                  style={{ backgroundColor: '#276EF1' }}
                >
                  <Plus className="w-5 h-5" />
                  <span>Add Product</span>
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <table className="w-full">
                  <thead style={{ backgroundColor: '#f9fafb' }}>
                    <tr className="border-b">
                      <th className="text-left py-4 px-6">Image</th>
                      <th className="text-left py-4 px-6">Name</th>
                      <th className="text-left py-4 px-6">Category</th>
                      <th className="text-right py-4 px-6">Price</th>
                      <th className="text-right py-4 px-6">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b hover:bg-gray-50">
                        <td className="py-4 px-6">
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                        </td>
                        <td className="py-4 px-6">{product.name}</td>
                        <td className="py-4 px-6">{product.category}</td>
                        <td className="py-4 px-6 text-right">${product.price.toFixed(2)}</td>
                        <td className="py-4 px-6">
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => handleEditProduct(product)}
                              className="p-2 rounded-lg transition-colors"
                              style={{ color: '#276EF1' }}
                            >
                              <Edit className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm('Are you sure you want to delete this product?')) {
                                  onDeleteProduct(product.id);
                                }
                              }}
                              className="p-2 text-red-500 hover:text-red-700 transition-colors"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <h1 className="text-3xl mb-8" style={{ color: '#333333' }}>
                Orders Management
              </h1>

              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                {orders.length > 0 ? (
                  <div className="divide-y">
                    {orders.map((order) => (
                      <div key={order.order_id} className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-lg mb-1" style={{ color: '#333333' }}>
                              Order #{order.order_id}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {new Date(order.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl" style={{ color: '#276EF1' }}>
                              ${order.total_amount.toFixed(2)}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                          <div>
                            <p className="text-gray-600">Customer</p>
                            <p style={{ color: '#333333' }}>{order.customer_name}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Email</p>
                            <p style={{ color: '#333333' }}>{order.customer_email}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Phone</p>
                            <p style={{ color: '#333333' }}>{order.customer_phone}</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-sm text-gray-600 mb-2">Items:</p>
                          <div className="space-y-1">
                            {order.items.map((item, idx) => (
                              <p key={idx} className="text-sm" style={{ color: '#333333' }}>
                                {item.product_name} × {item.quantity} - ${item.subtotal.toFixed(2)}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-16">No orders yet</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl mb-6" style={{ color: '#333333' }}>
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>

              <form onSubmit={handleSubmitProduct} className="space-y-4">
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                    placeholder="Enter product name"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                    placeholder="e.g., Electronics, Audio, Mobile"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                    Description *
                  </label>
                  <textarea
                    required
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 min-h-[100px]"
                    placeholder="Enter product description"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                    Price *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                    Image URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={productForm.image_url}
                    onChange={(e) => setProductForm({ ...productForm, image_url: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-lg text-white transition-all duration-200 hover:opacity-90"
                    style={{ backgroundColor: '#276EF1' }}
                  >
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(false);
                      setEditingProduct(null);
                      setProductForm({ name: '', category: '', description: '', price: '', image_url: '' });
                    }}
                    className="flex-1 py-3 rounded-lg border-2 transition-all duration-200 hover:bg-gray-50"
                    style={{ borderColor: '#e5e7eb', color: '#333333' }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
