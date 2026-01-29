import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import DataTable from '../../../components/admin/DataTable';
import StatusBadge from '../../../components/admin/StatusBadge';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import { blogService } from '../../../services/blogService';
import { Button } from '../../../components/ui/button';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';

const BlogList = () => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchPosts = useCallback(async ({ page, search }) => {
    const params = { page, per_page: 15 };
    if (search) params.search = search;
    if (statusFilter) params.status = statusFilter;
    return blogService.adminGetAll(params);
  }, [statusFilter]);

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await blogService.delete(deleteTarget.id);
      setDeleteTarget(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete post');
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns = [
    {
      header: 'Post',
      render: (row) => (
        <div className="flex items-center space-x-3">
          {row.featured_image ? (
            <img src={row.featured_image} alt="" className="w-12 h-8 rounded object-cover" />
          ) : (
            <div className="w-12 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-400 text-xs">No img</div>
          )}
          <div>
            <p className="font-medium text-gray-900 line-clamp-1">{row.title}</p>
            <p className="text-xs text-gray-500">{row.slug}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Category',
      render: (row) => (
        <span className="text-sm text-gray-600">{row.category || '—'}</span>
      ),
    },
    {
      header: 'Author',
      render: (row) => (
        <span className="text-sm text-gray-600">{row.author?.name || '—'}</span>
      ),
    },
    {
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Views',
      render: (row) => <span className="text-sm text-gray-600">{row.views || 0}</span>,
    },
    {
      header: 'Date',
      render: (row) => (
        <span className="text-sm text-gray-500">
          {row.published_at ? new Date(row.published_at).toLocaleDateString() : 'Not published'}
        </span>
      ),
    },
    {
      header: 'Actions',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="flex items-center justify-end space-x-1">
          <button onClick={(e) => { e.stopPropagation(); navigate(`/admin/blog/${row.id}/edit`); }} className="p-1.5 text-gray-400 hover:text-orange-500 rounded">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setDeleteTarget(row); }} className="p-1.5 text-gray-400 hover:text-red-500 rounded">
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
            <h1 className="text-2xl font-bold text-gray-900">Blog Posts</h1>
            <p className="text-gray-500 text-sm mt-1">Manage your blog content</p>
          </div>
          <Button onClick={() => navigate('/admin/blog/new')} className="bg-orange-500 hover:bg-orange-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            New Post
          </Button>
        </div>

        <DataTable
          columns={columns}
          fetchData={fetchPosts}
          searchPlaceholder="Search posts..."
          refreshKey={refreshKey}
          filters={
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setRefreshKey(k => k + 1); }}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">All Statuses</option>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          }
        />
      </div>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
        title="Delete Post"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
      />
    </AdminLayout>
  );
};

export default BlogList;
