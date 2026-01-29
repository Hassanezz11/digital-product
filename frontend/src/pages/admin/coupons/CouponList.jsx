import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import DataTable from '../../../components/admin/DataTable';
import StatusBadge from '../../../components/admin/StatusBadge';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import { couponService } from '../../../services/couponService';
import { Button } from '../../../components/ui/button';
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';

const CouponList = () => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchCoupons = useCallback(async ({ page, search }) => {
    const params = { page, per_page: 15 };
    if (search) params.search = search;
    if (statusFilter === 'active') params.is_active = true;
    if (statusFilter === 'inactive') params.is_active = false;
    return couponService.adminGetAll(params);
  }, [statusFilter]);

  const handleToggleActive = async (coupon) => {
    try {
      await couponService.toggleActive(coupon.id);
      setRefreshKey(k => k + 1);
    } catch (err) {
      alert('Failed to update coupon');
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await couponService.delete(deleteTarget.id);
      setDeleteTarget(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete coupon');
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns = [
    {
      header: 'Code',
      render: (row) => (
        <span className="font-mono font-bold text-gray-900 bg-gray-100 px-2 py-1 rounded">{row.code}</span>
      ),
    },
    {
      header: 'Discount',
      render: (row) => (
        <span className="text-sm font-medium text-gray-900">
          {row.discount_type === 'percentage' ? `${row.discount_value}%` : `${row.discount_value} MAD`}
        </span>
      ),
    },
    {
      header: 'Min Order',
      render: (row) => (
        <span className="text-sm text-gray-600">
          {row.min_order_amount ? `${row.min_order_amount} MAD` : '—'}
        </span>
      ),
    },
    {
      header: 'Usage',
      render: (row) => (
        <span className="text-sm text-gray-600">
          {row.used_count || 0} / {row.max_uses || '∞'}
        </span>
      ),
    },
    {
      header: 'Valid Period',
      render: (row) => (
        <div className="text-xs text-gray-500">
          {row.valid_from && <div>From: {new Date(row.valid_from).toLocaleDateString()}</div>}
          {row.valid_until && <div>Until: {new Date(row.valid_until).toLocaleDateString()}</div>}
          {!row.valid_from && !row.valid_until && <span>No limit</span>}
        </div>
      ),
    },
    {
      header: 'Status',
      render: (row) => <StatusBadge status={row.is_active ? 'active' : 'inactive'} />,
    },
    {
      header: 'Actions',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="flex items-center justify-end space-x-1">
          <button onClick={() => handleToggleActive(row)} className="p-1.5 text-gray-400 hover:text-orange-500 rounded">
            {row.is_active ? <ToggleRight className="w-5 h-5 text-green-500" /> : <ToggleLeft className="w-5 h-5" />}
          </button>
          <button onClick={() => navigate(`/admin/coupons/${row.id}/edit`)} className="p-1.5 text-gray-400 hover:text-orange-500 rounded">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={() => setDeleteTarget(row)} className="p-1.5 text-gray-400 hover:text-red-500 rounded">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Coupons</h1>
            <p className="text-gray-500 text-sm mt-1">Manage discount coupons</p>
          </div>
          <Button onClick={() => navigate('/admin/coupons/new')} className="bg-orange-500 hover:bg-orange-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Add Coupon
          </Button>
        </div>

        <DataTable
          columns={columns}
          fetchData={fetchCoupons}
          searchPlaceholder="Search by code..."
          refreshKey={refreshKey}
          filters={
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setRefreshKey(k => k + 1); }}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          }
        />
      </div>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
        title="Delete Coupon"
        message={`Are you sure you want to delete coupon "${deleteTarget?.code}"?`}
      />
    </AdminLayout>
  );
};

export default CouponList;
