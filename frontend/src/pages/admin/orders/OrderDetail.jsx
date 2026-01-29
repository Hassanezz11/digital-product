import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import { orderService } from '../../../services/orderService';
import { Button } from '../../../components/ui/button';
import {
  ArrowLeft, Loader2, User, Mail, CreditCard, Calendar,
  Package, DollarSign, Save
} from 'lucide-react';

const OrderDetail = () => {
  const { orderNumber } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newStatus, setNewStatus] = useState('');
  const [statusLoading, setStatusLoading] = useState(false);

  useEffect(() => {
    loadOrder();
  }, [orderNumber]);

  const loadOrder = async () => {
    try {
      const res = await orderService.adminGetByOrderNumber(orderNumber);
      setOrder(res.order);
      setNewStatus(res.order.status);
    } catch {
      navigate('/admin/orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    if (newStatus === order.status) return;
    setStatusLoading(true);
    try {
      await orderService.updateStatus(orderNumber, newStatus);
      loadOrder();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    } finally {
      setStatusLoading(false);
    }
  };

  const formatPrice = (p) => new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(p || 0);

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  const o = order;

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button onClick={() => navigate('/admin/orders')} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Order #{o.order_number}</h1>
              <p className="text-gray-500 text-sm">{new Date(o.created_at).toLocaleString()}</p>
            </div>
          </div>
          <StatusBadge status={o.status} className="text-sm px-3 py-1" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Order Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <h2 className="font-semibold text-gray-900 flex items-center space-x-2">
                  <Package className="w-4 h-4" />
                  <span>Order Items</span>
                </h2>
              </div>
              <div className="divide-y divide-gray-50">
                {(o.order_items || o.orderItems || []).map((item) => (
                  <div key={item.id} className="px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {item.product?.thumbnail_url && (
                        <img src={item.product.thumbnail_url} alt="" className="w-12 h-12 rounded-lg object-cover" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-gray-900">{item.product?.title || `Product #${item.product_id}`}</p>
                        <p className="text-xs text-gray-500 capitalize">{item.product?.product_type?.replace('_', ' ') || ''}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{formatPrice(item.price_at_purchase)}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="p-4 bg-gray-50 border-t border-gray-100 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-gray-900">{formatPrice(o.total_amount)}</span>
                </div>
                {o.discount_amount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Discount</span>
                    <span className="text-green-600">-{formatPrice(o.discount_amount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span>{formatPrice(o.final_amount)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Customer Info */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
              <h2 className="font-semibold text-gray-900">Customer</h2>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <User className="w-4 h-4 text-gray-400" />
                  {o.user ? (
                    <Link to={`/admin/users/${o.user.id}`} className="text-orange-500 hover:text-orange-600">
                      {o.user.name}
                    </Link>
                  ) : (
                    <span className="text-gray-700">N/A</span>
                  )}
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">{o.billing_email || o.user?.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <CreditCard className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700 capitalize">{o.payment_method || 'N/A'}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">{new Date(o.created_at).toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Update Status */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
              <h2 className="font-semibold text-gray-900">Update Status</h2>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="refunded">Refunded</option>
              </select>
              <Button
                onClick={handleStatusUpdate}
                disabled={statusLoading || newStatus === o.status}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white"
              >
                {statusLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                Update Status
              </Button>
              {newStatus === 'completed' && o.status !== 'completed' && (
                <p className="text-xs text-green-600 bg-green-50 p-2 rounded">
                  Setting to "completed" will grant product access to the customer.
                </p>
              )}
              {newStatus === 'refunded' && o.status !== 'refunded' && (
                <p className="text-xs text-red-600 bg-red-50 p-2 rounded">
                  Setting to "refunded" will revoke product access from the customer.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default OrderDetail;
