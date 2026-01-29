import { useState, useCallback } from 'react';
import AdminLayout from '../../../components/admin/AdminLayout';
import DataTable from '../../../components/admin/DataTable';
import StatusBadge from '../../../components/admin/StatusBadge';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import { reviewService } from '../../../services/reviewService';
import { Check, X, Trash2, Star } from 'lucide-react';

const ReviewList = () => {
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchReviews = useCallback(async ({ page, search }) => {
    const params = { page, per_page: 15 };
    if (search) params.search = search;
    if (statusFilter === 'approved') params.is_approved = true;
    if (statusFilter === 'pending') params.is_approved = false;
    return reviewService.adminGetAll(params);
  }, [statusFilter]);

  const handleApproval = async (reviewId, approve) => {
    try {
      await reviewService.updateApproval(reviewId, approve);
      setRefreshKey(k => k + 1);
    } catch (err) {
      alert('Failed to update review');
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await reviewService.adminDelete(deleteTarget.id);
      setDeleteTarget(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete review');
    } finally {
      setDeleteLoading(false);
    }
  };

  const renderStars = (rating) => (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map(star => (
        <Star key={star} className={`w-3.5 h-3.5 ${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
      ))}
    </div>
  );

  const columns = [
    {
      header: 'Product',
      render: (row) => (
        <div>
          <p className="font-medium text-gray-900 line-clamp-1">{row.product?.title || 'Unknown'}</p>
          <p className="text-xs text-gray-500">{row.product?.slug}</p>
        </div>
      ),
    },
    {
      header: 'User',
      render: (row) => (
        <div>
          <p className="text-sm text-gray-900">{row.user?.name || 'Anonymous'}</p>
          <p className="text-xs text-gray-500">{row.user?.email}</p>
        </div>
      ),
    },
    {
      header: 'Rating',
      render: (row) => renderStars(row.rating),
    },
    {
      header: 'Review',
      render: (row) => (
        <p className="text-sm text-gray-600 line-clamp-2 max-w-xs">{row.comment || 'No comment'}</p>
      ),
    },
    {
      header: 'Status',
      render: (row) => <StatusBadge status={row.is_approved ? 'approved' : 'pending'} />,
    },
    {
      header: 'Date',
      render: (row) => (
        <span className="text-sm text-gray-500">{new Date(row.created_at).toLocaleDateString()}</span>
      ),
    },
    {
      header: 'Actions',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="flex items-center justify-end space-x-1">
          {!row.is_approved && (
            <button onClick={() => handleApproval(row.id, true)} className="p-1.5 text-gray-400 hover:text-green-500 rounded" title="Approve">
              <Check className="w-4 h-4" />
            </button>
          )}
          {row.is_approved && (
            <button onClick={() => handleApproval(row.id, false)} className="p-1.5 text-gray-400 hover:text-yellow-500 rounded" title="Unapprove">
              <X className="w-4 h-4" />
            </button>
          )}
          <button onClick={() => setDeleteTarget(row)} className="p-1.5 text-gray-400 hover:text-red-500 rounded" title="Delete">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reviews</h1>
          <p className="text-gray-500 text-sm mt-1">Moderate product reviews</p>
        </div>

        <DataTable
          columns={columns}
          fetchData={fetchReviews}
          searchPlaceholder="Search reviews..."
          refreshKey={refreshKey}
          filters={
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setRefreshKey(k => k + 1); }}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">All Reviews</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
            </select>
          }
        />
      </div>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
        title="Delete Review"
        message="Are you sure you want to delete this review? This action cannot be undone."
      />
    </AdminLayout>
  );
};

export default ReviewList;
