import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { orderService } from '../../services/orderService';
import { Button } from '../../components/ui/button';
import {
  ShoppingBag,
  Package,
  Calendar,
  CreditCard,
  Download,
  ChevronLeft,
  ChevronRight,
  Eye,
  Loader2,
  CheckCircle,
  Clock,
  XCircle,
  RefreshCw
} from 'lucide-react';

const statusConfig = {
  pending: {
    icon: Clock,
    color: 'text-yellow-600',
    bg: 'bg-yellow-100',
    label: 'Pending',
  },
  completed: {
    icon: CheckCircle,
    color: 'text-green-600',
    bg: 'bg-green-100',
    label: 'Completed',
  },
  cancelled: {
    icon: XCircle,
    color: 'text-red-600',
    bg: 'bg-red-100',
    label: 'Cancelled',
  },
  refunded: {
    icon: RefreshCw,
    color: 'text-blue-600',
    bg: 'bg-blue-100',
    label: 'Refunded',
  },
};

const Orders = () => {
  const { orderNumber } = useParams();
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [statusFilter, setStatusFilter] = useState('');
  const [pagination, setPagination] = useState({
    currentPage: 1,
    lastPage: 1,
    total: 0,
  });

  useEffect(() => {
    if (orderNumber) {
      fetchOrderDetail(orderNumber);
    } else {
      fetchOrders();
    }
  }, [orderNumber, statusFilter, pagination.currentPage]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const params = {
        page: pagination.currentPage,
        per_page: 10,
      };

      if (statusFilter) {
        params.status = statusFilter;
      }

      const response = await orderService.getAll(params);
      setOrders(response.data || []);
      setPagination({
        currentPage: response.current_page || 1,
        lastPage: response.last_page || 1,
        total: response.total || 0,
      });
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrderDetail = async (number) => {
    setLoadingDetail(true);
    try {
      const response = await orderService.getById(number);
      setSelectedOrder(response.order);
    } catch (error) {
      console.error('Error fetching order detail:', error);
    } finally {
      setLoadingDetail(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handlePageChange = (page) => {
    setPagination((prev) => ({ ...prev, currentPage: page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Order Detail View
  if (orderNumber) {
    if (loadingDetail) {
      return (
        <DashboardLayout>
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
          </div>
        </DashboardLayout>
      );
    }

    if (!selectedOrder) {
      return (
        <DashboardLayout>
          <div className="text-center py-20">
            <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Order not found</h3>
            <Link to="/dashboard/orders">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                Back to Orders
              </Button>
            </Link>
          </div>
        </DashboardLayout>
      );
    }

    const status = statusConfig[selectedOrder.status] || statusConfig.pending;
    const StatusIcon = status.icon;

    return (
      <DashboardLayout>
        <div className="space-y-6">
          {/* Back Button */}
          <Link
            to="/dashboard/orders"
            className="inline-flex items-center text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Orders
          </Link>

          {/* Order Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Order Number</p>
                <h1 className="text-2xl font-bold text-gray-900 font-mono">
                  {selectedOrder.order_number}
                </h1>
              </div>
              <div className={`inline-flex items-center px-4 py-2 rounded-full ${status.bg} ${status.color}`}>
                <StatusIcon className="w-4 h-4 mr-2" />
                <span className="font-medium">{status.label}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-100">
              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-medium text-gray-900">{formatDate(selectedOrder.created_at)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Payment Method</p>
                <p className="font-medium text-gray-900 capitalize">{selectedOrder.payment_method}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium text-gray-900">{selectedOrder.billing_email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Total</p>
                <p className="font-bold text-orange-500 text-lg">{formatPrice(selectedOrder.final_amount)}</p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">Order Items</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {selectedOrder.order_items?.map((item) => (
                <div key={item.id} className="p-4 flex items-center space-x-4">
                  <img
                    src={item.product?.thumbnail_url || '/placeholder.png'}
                    alt={item.product?.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/products/${item.product?.slug}`}
                      className="font-medium text-gray-900 hover:text-orange-500"
                    >
                      {item.product?.title}
                    </Link>
                    <p className="text-sm text-gray-500">
                      {item.product?.product_type?.replace('_', ' ')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{formatPrice(item.price_at_purchase)}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="p-4 bg-gray-50 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(selectedOrder.total_amount)}</span>
              </div>
              {selectedOrder.discount_amount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-{formatPrice(selectedOrder.discount_amount)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-200">
                <span>Total</span>
                <span>{formatPrice(selectedOrder.final_amount)}</span>
              </div>
            </div>
          </div>

          {/* Access Products */}
          {selectedOrder.status === 'completed' && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <div className="flex items-center space-x-3 mb-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <h3 className="font-semibold text-green-800">Payment Successful</h3>
              </div>
              <p className="text-green-700 mb-4">
                Your products are ready! You can access them from your library.
              </p>
              <Link to="/dashboard/my-products">
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Access My Products
                </Button>
              </Link>
            </div>
          )}
        </div>
      </DashboardLayout>
    );
  }

  // Orders List View
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
            <p className="text-gray-600 mt-1">View and track your order history</p>
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPagination((prev) => ({ ...prev, currentPage: 1 }));
            }}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="">All Orders</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
            <option value="refunded">Refunded</option>
          </select>
        </div>

        {/* Orders List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders yet</h3>
            <p className="text-gray-500 mb-6">
              When you make a purchase, your orders will appear here
            </p>
            <Link to="/products">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                Browse Products
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const status = statusConfig[order.status] || statusConfig.pending;
              const StatusIcon = status.icon;

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
                >
                  {/* Order Header */}
                  <div className="p-4 bg-gray-50 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center space-x-4">
                      <div>
                        <p className="text-sm text-gray-500">Order</p>
                        <p className="font-mono font-medium text-gray-900">{order.order_number}</p>
                      </div>
                      <div className="hidden sm:block h-8 w-px bg-gray-200" />
                      <div className="hidden sm:block">
                        <p className="text-sm text-gray-500">Date</p>
                        <p className="font-medium text-gray-900">{formatDate(order.created_at).split(',')[0]}</p>
                      </div>
                    </div>
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${status.bg} ${status.color}`}>
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {status.label}
                    </div>
                  </div>

                  {/* Order Items Preview */}
                  <div className="p-4">
                    <div className="flex items-center space-x-3 overflow-x-auto">
                      {order.order_items?.slice(0, 3).map((item) => (
                        <img
                          key={item.id}
                          src={item.product?.thumbnail_url || '/placeholder.png'}
                          alt={item.product?.title}
                          className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                        />
                      ))}
                      {order.order_items?.length > 3 && (
                        <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                          <span className="text-gray-500 text-sm">+{order.order_items.length - 3}</span>
                        </div>
                      )}
                      <div className="flex-1 min-w-0 pl-3">
                        <p className="text-sm text-gray-500">
                          {order.order_items?.length} {order.order_items?.length === 1 ? 'item' : 'items'}
                        </p>
                        <p className="font-bold text-gray-900">{formatPrice(order.final_amount)}</p>
                      </div>
                      <Link to={`/dashboard/orders/${order.order_number}`}>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {pagination.lastPage > 1 && (
          <div className="flex items-center justify-center space-x-2 mt-8">
            <Button
              variant="outline"
              disabled={pagination.currentPage === 1}
              onClick={() => handlePageChange(pagination.currentPage - 1)}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>
            <span className="px-4 py-2 text-sm text-gray-600">
              Page {pagination.currentPage} of {pagination.lastPage}
            </span>
            <Button
              variant="outline"
              disabled={pagination.currentPage === pagination.lastPage}
              onClick={() => handlePageChange(pagination.currentPage + 1)}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Orders;
