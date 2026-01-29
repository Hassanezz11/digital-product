import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import DataTable from '../../../components/admin/DataTable';
import StatusBadge from '../../../components/admin/StatusBadge';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import { productService } from '../../../services/productService';
import { categoryService } from '../../../services/categoryService';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { Button } from '../../../components/ui/button';

const PRODUCT_TYPES = [
  { value: '', label: 'All Types' },
  { value: 'course', label: 'Course' },
  { value: 'ai_agent', label: 'AI Agent' },
  { value: 'template', label: 'Template' },
  { value: 'software', label: 'Software' },
  { value: 'ebook', label: 'E-Book' },
  { value: 'subscription', label: 'Subscription' },
];

const ProductList = () => {
  const navigate = useNavigate();
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [categories, setCategories] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    categoryService.getAll().then(res => {
      setCategories(res.categories || []);
    }).catch(() => {});
  }, []);

  const fetchProducts = useCallback(async ({ page, search }) => {
    const params = { page, per_page: 15 };
    if (search) params.search = search;
    if (typeFilter) params.product_type = typeFilter;
    if (statusFilter) params.status = statusFilter;
    if (categoryFilter) params.category_id = categoryFilter;
    return productService.adminGetAll(params);
  }, [typeFilter, statusFilter, categoryFilter]);

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await productService.delete(deleteTarget.id);
      setDeleteTarget(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete product');
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns = [
    {
      header: 'Product',
      render: (row) => (
        <div className="flex items-center space-x-3">
          {row.images?.[0]?.image_url ? (
            <img src={row.images[0].image_url} alt="" className="w-10 h-10 rounded-lg object-cover" />
          ) : (
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 text-xs">No img</div>
          )}
          <div>
            <p className="font-medium text-gray-900 line-clamp-1">{row.title}</p>
            <p className="text-xs text-gray-500">{row.slug}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Type',
      render: (row) => (
        <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded capitalize">
          {row.product_type?.replace('_', ' ')}
        </span>
      ),
    },
    {
      header: 'Category',
      render: (row) => <span className="text-sm text-gray-600">{row.category?.name || '—'}</span>,
    },
    {
      header: 'Price',
      render: (row) => (
        <span className="text-sm font-medium text-gray-900">
          {row.is_free ? 'Free' : `${parseFloat(row.price).toFixed(2)} MAD`}
        </span>
      ),
    },
    {
      header: 'Sales',
      render: (row) => <span className="text-sm text-gray-600">{row.total_sales || 0}</span>,
    },
    {
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Actions',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="flex items-center justify-end space-x-1">
          <button onClick={(e) => { e.stopPropagation(); navigate(`/admin/products/${row.id}/edit`); }} className="p-1.5 text-gray-400 hover:text-orange-500 rounded">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setDeleteTarget(row); }} className="p-1.5 text-gray-400 hover:text-red-500 rounded">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  const filterSelect = (value, setter, options, placeholder) => (
    <select
      value={value}
      onChange={(e) => { setter(e.target.value); setRefreshKey(k => k + 1); }}
      className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
    >
      <option value="">{placeholder}</option>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Products</h1>
            <p className="text-gray-500 text-sm mt-1">Manage your digital products</p>
          </div>
          <Button onClick={() => navigate('/admin/products/new')} className="bg-orange-500 hover:bg-orange-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </div>

        <DataTable
          columns={columns}
          fetchData={fetchProducts}
          searchPlaceholder="Search products..."
          refreshKey={refreshKey}
          filters={
            <div className="flex gap-2">
              {filterSelect(typeFilter, setTypeFilter, PRODUCT_TYPES.slice(1), 'All Types')}
              {filterSelect(statusFilter, setStatusFilter, [
                { value: 'draft', label: 'Draft' },
                { value: 'published', label: 'Published' },
                { value: 'archived', label: 'Archived' },
              ], 'All Statuses')}
              {filterSelect(categoryFilter, setCategoryFilter, categories.map(c => ({ value: c.id, label: c.name })), 'All Categories')}
            </div>
          }
        />
      </div>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
      />
    </AdminLayout>
  );
};

export default ProductList;
