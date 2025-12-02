import { useState } from 'react';
import { CheckCircle, CreditCard, User, Mail, Phone } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutPageProps {
  cart: CartItem[];
  onPlaceOrder: (name: string, email: string, phone: string) => void;
  onNavigate: (page: string) => void;
}

export const CheckoutPage = ({ cart, onPlaceOrder, onNavigate }: CheckoutPageProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'credit-card'
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPlaceOrder(formData.name, formData.email, formData.phone);
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <CheckCircle className="w-24 h-24 mx-auto mb-6" style={{ color: '#10b981' }} />
            <h1 className="text-4xl mb-4" style={{ color: '#333333' }}>
              Order Placed Successfully!
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Thank you for your purchase. We've sent a confirmation email to {formData.email}
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => onNavigate('products')}
                className="px-8 py-3 rounded-lg text-white transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: '#276EF1' }}
              >
                Continue Shopping
              </button>
              <button
                onClick={() => onNavigate('home')}
                className="px-8 py-3 rounded-lg border-2 transition-all duration-200 hover:bg-gray-50"
                style={{ borderColor: '#276EF1', color: '#276EF1' }}
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl mb-8" style={{ color: '#333333' }}>
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Customer Information */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl mb-6" style={{ color: '#333333' }}>
                  Customer Information
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                      <User className="w-4 h-4 inline mr-2" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition-all"
                      style={{ color: '#333333' }}
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                      <Mail className="w-4 h-4 inline mr-2" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition-all"
                      style={{ color: '#333333' }}
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                      <Phone className="w-4 h-4 inline mr-2" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition-all"
                      style={{ color: '#333333' }}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl mb-6" style={{ color: '#333333' }}>
                  Shipping Address
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                      Street Address
                    </label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition-all"
                      style={{ color: '#333333' }}
                      placeholder="123 Main St"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                        City
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition-all"
                        style={{ color: '#333333' }}
                        placeholder="New York"
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-2" style={{ color: '#333333' }}>
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        value={formData.zipCode}
                        onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 transition-all"
                        style={{ color: '#333333' }}
                        placeholder="10001"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl mb-6" style={{ color: '#333333' }}>
                  <CreditCard className="w-6 h-6 inline mr-2" />
                  Payment Method
                </h2>
                
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all"
                         style={{ borderColor: formData.paymentMethod === 'credit-card' ? '#276EF1' : '#e5e7eb' }}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="credit-card"
                      checked={formData.paymentMethod === 'credit-card'}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      style={{ accentColor: '#276EF1' }}
                    />
                    <span style={{ color: '#333333' }}>Credit Card</span>
                  </label>

                  <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all"
                         style={{ borderColor: formData.paymentMethod === 'paypal' ? '#276EF1' : '#e5e7eb' }}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paypal"
                      checked={formData.paymentMethod === 'paypal'}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      style={{ accentColor: '#276EF1' }}
                    />
                    <span style={{ color: '#333333' }}>PayPal</span>
                  </label>

                  <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all"
                         style={{ borderColor: formData.paymentMethod === 'cash' ? '#276EF1' : '#e5e7eb' }}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={formData.paymentMethod === 'cash'}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      style={{ accentColor: '#276EF1' }}
                    />
                    <span style={{ color: '#333333' }}>Cash on Delivery</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-lg text-white text-lg transition-all duration-200 hover:opacity-90"
                style={{ backgroundColor: '#276EF1' }}
              >
                Confirm Order
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h2 className="text-2xl mb-6" style={{ color: '#333333' }}>
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.product.image_url}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm" style={{ color: '#333333' }}>
                        {item.product.name}
                      </p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      <p className="text-sm" style={{ color: '#276EF1' }}>
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (10%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-xl" style={{ color: '#333333' }}>
                    <span>Total</span>
                    <span style={{ color: '#276EF1' }}>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
