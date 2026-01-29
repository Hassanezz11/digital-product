import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import FormModal from '../../../components/admin/FormModal';
import { categoryService } from '../../../services/categoryService';
import { Button } from '../../../components/ui/button';
import { Plus, Edit, Trash2, GripVertical, ChevronRight, Loader2 } from 'lucide-react';

const CategoryList = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: '', description: '', parent_id: '', icon: '', is_active: true });
  const [expanded, setExpanded] = useState({});

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await categoryService.getAll({ with_children: true });
      setCategories(res.categories || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await categoryService.delete(deleteTarget.id);
      setDeleteTarget(null);
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete category');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleCreate = async () => {
    setCreateLoading(true);
    try {
      await categoryService.create({
        ...newCategory,
        parent_id: newCategory.parent_id || null,
      });
      setShowCreateModal(false);
      setNewCategory({ name: '', description: '', parent_id: '', icon: '', is_active: true });
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create category');
    } finally {
      setCreateLoading(false);
    }
  };

  const toggleExpand = (id) => setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  const renderCategory = (cat, level = 0) => (
    <div key={cat.id}>
      <div className={`flex items-center justify-between p-4 hover:bg-gray-50 border-b border-gray-100 ${level > 0 ? 'bg-gray-50/50' : ''}`}
        style={{ paddingLeft: `${16 + level * 24}px` }}>
        <div className="flex items-center space-x-3">
          <GripVertical className="w-4 h-4 text-gray-300 cursor-grab" />
          {cat.children?.length > 0 && (
            <button onClick={() => toggleExpand(cat.id)} className="p-0.5 hover:bg-gray-200 rounded">
              <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${expanded[cat.id] ? 'rotate-90' : ''}`} />
            </button>
          )}
          {cat.icon && <span className="text-lg">{cat.icon}</span>}
          <div>
            <p className="font-medium text-gray-900">{cat.name}</p>
            <p className="text-xs text-gray-500">{cat.slug} · {cat.products_count || 0} products</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <StatusBadge status={cat.is_active ? 'active' : 'inactive'} />
          <button onClick={() => navigate(`/admin/categories/${cat.id}/edit`)} className="p-1.5 text-gray-400 hover:text-orange-500 rounded">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={() => setDeleteTarget(cat)} className="p-1.5 text-gray-400 hover:text-red-500 rounded">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      {expanded[cat.id] && cat.children?.map(child => renderCategory(child, level + 1))}
    </div>
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
            <p className="text-gray-500 text-sm mt-1">Organize your products into categories</p>
          </div>
          <Button onClick={() => setShowCreateModal(true)} className="bg-orange-500 hover:bg-orange-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Add Category
          </Button>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-48">
              <Loader2 className="w-6 h-6 text-orange-500 animate-spin" />
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>No categories yet</p>
              <button onClick={() => setShowCreateModal(true)} className="text-orange-500 hover:underline mt-2">Create your first category</button>
            </div>
          ) : (
            <div>{categories.map(cat => renderCategory(cat))}</div>
          )}
        </div>
      </div>

      {/* Create Modal */}
      <FormModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreate}
        loading={createLoading}
        title="Create Category"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
            <input type="text" value={newCategory.name} onChange={(e) => setNewCategory(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Icon (emoji)</label>
            <input type="text" value={newCategory.icon} onChange={(e) => setNewCategory(prev => ({ ...prev, icon: e.target.value }))}
              placeholder="📚" className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Parent Category</label>
            <select value={newCategory.parent_id} onChange={(e) => setNewCategory(prev => ({ ...prev, parent_id: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
              <option value="">None (top-level)</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea value={newCategory.description} onChange={(e) => setNewCategory(prev => ({ ...prev, description: e.target.value }))}
              rows={3} className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="checkbox" checked={newCategory.is_active} onChange={(e) => setNewCategory(prev => ({ ...prev, is_active: e.target.checked }))}
              className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500" />
            <span className="text-sm text-gray-700">Active</span>
          </label>
        </div>
      </FormModal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
        title="Delete Category"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This cannot be undone.`}
      />
    </AdminLayout>
  );
};

export default CategoryList;
