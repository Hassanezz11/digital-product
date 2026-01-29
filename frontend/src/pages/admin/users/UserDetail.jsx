import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import { userService } from '../../../services/userService';
import { productService } from '../../../services/productService';
import { Button } from '../../../components/ui/button';
import {
  ArrowLeft, Loader2, Edit, Trash2, ShieldCheck, Package,
  ShoppingBag, Calendar, Mail, User, Plus, X
} from 'lucide-react';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Grant access state
  const [showGrant, setShowGrant] = useState(false);
  const [products, setProducts] = useState([]);
  const [grantProductId, setGrantProductId] = useState('');
  const [grantLoading, setGrantLoading] = useState(false);

  useEffect(() => {
    loadUser();
  }, [id]);

  const loadUser = async () => {
    try {
      const res = await userService.getById(id);
      setUserData(res.user);
    } catch {
      navigate('/admin/users');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await userService.delete(id);
      navigate('/admin/users');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete user');
      setDeleteLoading(false);
    }
  };

  const handleGrantAccess = async () => {
    if (!grantProductId) return;
    setGrantLoading(true);
    try {
      await userService.grantAccess(id, grantProductId, 'gift');
      setShowGrant(false);
      setGrantProductId('');
      loadUser();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to grant access');
    } finally {
      setGrantLoading(false);
    }
  };

  const handleRevokeAccess = async (productId) => {
    if (!window.confirm('Revoke access to this product?')) return;
    try {
      await userService.revokeAccess(id, productId);
      loadUser();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to revoke access');
    }
  };

  const openGrantModal = async () => {
    setShowGrant(true);
    try {
      const res = await productService.adminGetAll({ per_page: 100 });
      setProducts(res.data || []);
    } catch {
      setProducts([]);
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

  const u = userData;

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button onClick={() => navigate('/admin/users')} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{u.name}</h1>
              <p className="text-gray-500 text-sm">{u.email}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={() => navigate(`/admin/users/${id}/edit`)}>
              <Edit className="w-4 h-4 mr-2" /> Edit
            </Button>
            <Button variant="outline" onClick={() => setDeleteConfirm(true)} className="text-red-600 border-red-200 hover:bg-red-50">
              <Trash2 className="w-4 h-4 mr-2" /> Delete
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Info */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
            <h2 className="font-semibold text-gray-900">Profile Info</h2>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-gray-700">{u.name}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-700">{u.email}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <ShieldCheck className="w-4 h-4 text-gray-400" />
                <StatusBadge status={u.role} />
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-gray-700">Joined {new Date(u.created_at).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-3">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-lg font-bold text-gray-900">{u.orders_count ?? 0}</p>
                <p className="text-xs text-gray-500">Orders</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-lg font-bold text-gray-900">{u.product_access_count ?? 0}</p>
                <p className="text-xs text-gray-500">Products</p>
              </div>
            </div>
          </div>

          {/* Product Access */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h2 className="font-semibold text-gray-900 flex items-center space-x-2">
                  <Package className="w-4 h-4" />
                  <span>Product Access</span>
                </h2>
                <Button size="sm" onClick={openGrantModal} className="bg-orange-500 hover:bg-orange-600 text-white">
                  <Plus className="w-3 h-3 mr-1" /> Grant Access
                </Button>
              </div>
              <div className="divide-y divide-gray-50">
                {(!u.product_access || u.product_access.length === 0) ? (
                  <p className="p-6 text-sm text-gray-500 text-center">No product access granted</p>
                ) : (
                  u.product_access.map((access) => (
                    <div key={access.id} className="px-4 py-3 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{access.product?.title || `Product #${access.product_id}`}</p>
                        <p className="text-xs text-gray-500">
                          Granted {new Date(access.access_granted_at || access.created_at).toLocaleDateString()}
                          {access.expires_at && ` · Expires ${new Date(access.expires_at).toLocaleDateString()}`}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRevokeAccess(access.product_id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Recent Orders */}
            {u.recent_orders && u.recent_orders.length > 0 && (
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                  <h2 className="font-semibold text-gray-900 flex items-center space-x-2">
                    <ShoppingBag className="w-4 h-4" />
                    <span>Recent Orders</span>
                  </h2>
                </div>
                <div className="divide-y divide-gray-50">
                  {u.recent_orders.map((order) => (
                    <Link key={order.id} to={`/admin/orders/${order.order_number}`} className="px-4 py-3 flex items-center justify-between hover:bg-gray-50">
                      <div>
                        <p className="text-sm font-medium text-gray-900">#{order.order_number}</p>
                        <p className="text-xs text-gray-500">{new Date(order.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-medium">{formatPrice(order.final_amount)}</span>
                        <StatusBadge status={order.status} />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Grant Access Modal */}
      {showGrant && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setShowGrant(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
              <h3 className="text-lg font-semibold mb-4">Grant Product Access</h3>
              <select
                value={grantProductId}
                onChange={(e) => setGrantProductId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm mb-4"
              >
                <option value="">Select a product...</option>
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.title}</option>
                ))}
              </select>
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowGrant(false)}>Cancel</Button>
                <Button onClick={handleGrantAccess} disabled={!grantProductId || grantLoading} className="bg-orange-500 hover:bg-orange-600 text-white">
                  {grantLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                  Grant
                </Button>
              </div>
            </div>
          </div>
        </>
      )}

      <ConfirmDialog
        isOpen={deleteConfirm}
        onClose={() => setDeleteConfirm(false)}
        onConfirm={handleDelete}
        loading={deleteLoading}
        title="Delete User"
        message={`Are you sure you want to delete "${u.name}"? This cannot be undone.`}
      />
    </AdminLayout>
  );
};

export default UserDetail;
