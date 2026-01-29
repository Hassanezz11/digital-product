import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { Button } from '../../components/ui/button';
import { cartService } from '../../services/cartService';
import { orderService } from '../../services/orderService';
import { useAuth } from '../../contexts/AuthContext';
import {
  CreditCard,
  Lock,
  ArrowLeft,
  CheckCircle,
  Loader2,
  AlertCircle,
  Package,
  Mail,
  ShoppingBag
} from 'lucide-react';

const paymentMethods = [
  {
    id: 'cmi',
    name: 'Credit/Debit Card',
    description: 'Pay securely with your card via CMI',
    icon: CreditCard,
    available: true,
  },
  {
    id: 'paypal',
    name: 'PayPal',
    description: 'Pay with your PayPal account',
    icon: () => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"/>
      </svg>
    ),
    available: true,
  },
  {
    id: 'free',
    name: 'Free Checkout',
    description: 'No payment required for free items',
    icon: CheckCircle,
    available: false, // Will be enabled if total is 0
  },
];

const Checkout = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('cmi');
  const [billingEmail, setBillingEmail] = useState('');
  const [error, setError] = useState('');
  const [orderComplete, setOrderComplete] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }
    setBillingEmail(user?.email || '');
    fetchCart();
  }, [isAuthenticated, navigate, user]);

  const fetchCart = async () => {
    try {
      const response = await cartService.get();
      setCart(response);

      // If cart is empty, redirect to cart page
      if (!response.cart?.cart_items?.length) {
        navigate('/cart');
        return;
      }

      // If total is 0, enable free checkout
      const subtotal = response.subtotal || 0;
      const discount = response.cart?.discount_amount || 0;
      if (subtotal - discount <= 0) {
        setSelectedPayment('free');
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
      navigate('/cart');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(price);
  };

  const subtotal = cart?.subtotal || 0;
  const discount = cart?.cart?.discount_amount || 0;
  const total = subtotal - discount;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setProcessing(true);

    try {
      // Create order
      const orderResponse = await orderService.create({
        payment_method: selectedPayment,
        billing_email: billingEmail,
        coupon_code: cart?.cart?.coupon_code || null,
      });

      const order = orderResponse.order;

      // If free checkout, complete immediately
      if (selectedPayment === 'free' || total <= 0) {
        await orderService.processPayment(order.order_number, 'FREE_CHECKOUT');
        setCompletedOrder(order);
        setOrderComplete(true);
        return;
      }

      // For paid orders, simulate payment (in production, redirect to payment gateway)
      // This is a demo - in real app, integrate with CMI or PayPal
      const paymentId = `PAY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      await orderService.processPayment(order.order_number, paymentId);
      setCompletedOrder(order);
      setOrderComplete(true);
    } catch (error) {
      setError(error.response?.data?.message || 'An error occurred. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  // Order Complete State
  if (orderComplete && completedOrder) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="max-w-2xl mx-auto px-4 py-16">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-3">Order Confirmed!</h1>
            <p className="text-gray-600 mb-6">
              Thank you for your purchase. Your order has been processed successfully.
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <div className="text-sm text-gray-500 mb-1">Order Number</div>
              <div className="text-xl font-mono font-bold text-gray-900">
                {completedOrder.order_number}
              </div>
            </div>

            <div className="space-y-3">
              <Link to="/dashboard/my-products" className="block">
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3">
                  <Package className="w-5 h-5 mr-2" />
                  Access Your Products
                </Button>
              </Link>

              <Link to="/dashboard/orders" className="block">
                <Button variant="outline" className="w-full py-3">
                  View Order Details
                </Button>
              </Link>

              <Link to="/products" className="block">
                <Button variant="ghost" className="w-full py-3 text-gray-600">
                  Continue Shopping
                </Button>
              </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-sm text-gray-500">
                A confirmation email has been sent to <strong>{billingEmail}</strong>
              </p>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  const cartItems = cart?.cart?.cart_items || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <Link to="/cart" className="text-gray-400 hover:text-gray-600">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
              <p className="text-sm text-gray-500">Complete your purchase securely</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Payment Details */}
            <div className="space-y-6">
              {/* Billing Email */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Mail className="w-5 h-5 mr-2 text-orange-500" />
                  Billing Information
                </h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={billingEmail}
                    onChange={(e) => setBillingEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    Your receipt and product access details will be sent here
                  </p>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <CreditCard className="w-5 h-5 mr-2 text-orange-500" />
                  Payment Method
                </h2>

                <div className="space-y-3">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    const isAvailable = method.id === 'free' ? total <= 0 : method.available;

                    if (!isAvailable && method.id === 'free') return null;

                    return (
                      <label
                        key={method.id}
                        className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${
                          selectedPayment === method.id
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-gray-200 hover:border-orange-200'
                        } ${!isAvailable ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={selectedPayment === method.id}
                          onChange={() => isAvailable && setSelectedPayment(method.id)}
                          disabled={!isAvailable}
                          className="sr-only"
                        />
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          selectedPayment === method.id ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="ml-4 flex-1">
                          <p className="font-medium text-gray-900">{method.name}</p>
                          <p className="text-sm text-gray-500">{method.description}</p>
                        </div>
                        {selectedPayment === method.id && (
                          <CheckCircle className="w-5 h-5 text-orange-500" />
                        )}
                      </label>
                    );
                  })}
                </div>

                {/* Demo Notice */}
                {selectedPayment !== 'free' && (
                  <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-700">
                      <strong>Demo Mode:</strong> This is a demonstration. In production, you would be redirected to a secure payment gateway.
                    </p>
                  </div>
                )}
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-center space-x-2 text-red-600 bg-red-50 px-4 py-3 rounded-lg">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{error}</span>
                </div>
              )}

              {/* Security Badge */}
              <div className="flex items-center space-x-3 text-sm text-gray-500">
                <Lock className="w-5 h-5 text-green-500" />
                <span>Your payment is secured with 256-bit SSL encryption</span>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <ShoppingBag className="w-5 h-5 mr-2 text-orange-500" />
                  Order Summary
                </h2>

                {/* Items */}
                <div className="space-y-4 max-h-64 overflow-y-auto mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3">
                      <img
                        src={item.product?.thumbnail_url || item.product?.images?.[0]?.image_url || '/placeholder.png'}
                        alt={item.product?.title}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 line-clamp-1">
                          {item.product?.title}
                        </p>
                        <p className="text-sm text-gray-500">
                          {item.product?.product_type?.replace('_', ' ')}
                        </p>
                      </div>
                      <div className="text-right">
                        {item.product?.is_free ? (
                          <span className="font-medium text-green-600">Free</span>
                        ) : (
                          <span className="font-medium text-gray-900">
                            {formatPrice(item.product?.price)}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="space-y-3 border-t border-gray-100 pt-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xl font-bold text-gray-900 pt-3 border-t border-gray-100">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={processing}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 text-lg font-semibold mt-6"
                >
                  {processing ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : total <= 0 ? (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Complete Free Order
                    </>
                  ) : (
                    <>
                      <Lock className="w-5 h-5 mr-2" />
                      Pay {formatPrice(total)}
                    </>
                  )}
                </Button>

                {/* Terms */}
                <p className="mt-4 text-xs text-gray-500 text-center">
                  By completing your purchase, you agree to our{' '}
                  <Link to="/terms" className="text-orange-500 hover:underline">Terms of Service</Link>
                  {' '}and{' '}
                  <Link to="/privacy" className="text-orange-500 hover:underline">Privacy Policy</Link>
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
