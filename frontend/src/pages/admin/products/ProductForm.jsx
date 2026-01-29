import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import ImageUploader from '../../../components/admin/ImageUploader';
import { productService } from '../../../services/productService';
import { categoryService } from '../../../services/categoryService';
import { Button } from '../../../components/ui/button';
import { ArrowLeft, Loader2, Save } from 'lucide-react';

import CourseFields from './type-fields/CourseFields';
import AiAgentFields from './type-fields/AiAgentFields';
import TemplateFields from './type-fields/TemplateFields';
import SoftwareFields from './type-fields/SoftwareFields';
import EbookFields from './type-fields/EbookFields';
import SubscriptionFields from './type-fields/SubscriptionFields';

const PRODUCT_TYPES = [
  { value: 'course', label: 'Course' },
  { value: 'ai_agent', label: 'AI Agent' },
  { value: 'template', label: 'Template' },
  { value: 'software', label: 'Software' },
  { value: 'ebook', label: 'E-Book' },
  { value: 'subscription', label: 'Subscription' },
];

const TYPE_COMPONENTS = {
  course: CourseFields,
  ai_agent: AiAgentFields,
  template: TemplateFields,
  software: SoftwareFields,
  ebook: EbookFields,
  subscription: SubscriptionFields,
};

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState([]);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    title: '',
    slug: '',
    description: '',
    short_description: '',
    price: '',
    is_free: false,
    product_type: 'course',
    category_id: '',
    status: 'published',
    thumbnail_url: '',
    preview_url: '',
    images: [],
    metadata: {},
  });

  useEffect(() => {
    categoryService.getAll().then(res => {
      setCategories(res.categories || []);
    });

    if (isEdit) {
      setLoading(true);
      productService.adminGet(id).then(res => {
        const product = res.product;
        if (product) {
          setForm({
            title: product.title || '',
            slug: product.slug || '',
            description: product.description || '',
            short_description: product.short_description || '',
            price: product.price || '',
            is_free: product.is_free || false,
            product_type: product.product_type || 'course',
            category_id: product.category_id || '',
            status: product.status || 'published',
            thumbnail_url: product.thumbnail_url || '',
            preview_url: product.preview_url || '',
            images: product.images || [],
            metadata: product.metadata || {},
          });
        }
      }).catch(() => {
        alert('Failed to load product');
        navigate('/admin/products');
      }).finally(() => setLoading(false));
    }
  }, [id, isEdit, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});

    try {
      const data = {
        ...form,
        price: parseFloat(form.price) || 0,
        images: form.images.map((img, i) => ({
          ...img,
          id: img.id,
          image_url: img.image_url,
          alt_text: img.alt_text || '',
          is_primary: img.is_primary || i === 0,
        })),
      };

      if (isEdit) {
        await productService.update(id, data);
      } else {
        await productService.create(data);
      }
      navigate('/admin/products');
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        alert(err.response?.data?.message || 'Failed to save product');
      }
    } finally {
      setSaving(false);
    }
  };

  const TypeFieldsComponent = TYPE_COMPONENTS[form.product_type];

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button type="button" onClick={() => navigate('/admin/products')} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{isEdit ? 'Edit Product' : 'New Product'}</h1>
              <p className="text-gray-500 text-sm mt-1">{isEdit ? 'Update product details' : 'Create a new digital product'}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button type="button" variant="outline" onClick={() => navigate('/admin/products')}>Cancel</Button>
            <Button type="submit" disabled={saving} className="bg-orange-500 hover:bg-orange-600 text-white">
              {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
              {isEdit ? 'Update' : 'Create'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
              <h2 className="font-semibold text-gray-900">Basic Information</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input type="text" name="title" value={form.title} onChange={handleChange} required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title[0]}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                <input type="text" name="slug" value={form.slug} onChange={handleChange} placeholder="auto-generated if empty"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Short Description</label>
                <input type="text" name="short_description" value={form.short_description} onChange={handleChange} maxLength={500}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={6} required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description[0]}</p>}
              </div>
            </div>

            {/* Images */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
              <h2 className="font-semibold text-gray-900">Images</h2>
              <ImageUploader images={form.images} onChange={(images) => setForm(prev => ({ ...prev, images }))} />
            </div>

            {/* Type-Specific Fields */}
            {TypeFieldsComponent && (
              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
                <h2 className="font-semibold text-gray-900">{PRODUCT_TYPES.find(t => t.value === form.product_type)?.label} Details</h2>
                <TypeFieldsComponent metadata={form.metadata} onChange={(metadata) => setForm(prev => ({ ...prev, metadata }))} />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status & Type */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
              <h2 className="font-semibold text-gray-900">Organization</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Type *</label>
                <select name="product_type" value={form.product_type} onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                  {PRODUCT_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                <select name="category_id" value={form.category_id} onChange={handleChange} required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option value="">Select category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                {errors.category_id && <p className="text-red-500 text-xs mt-1">{errors.category_id[0]}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select name="status" value={form.status} onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
              <h2 className="font-semibold text-gray-900">Pricing</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price (MAD) *</label>
                <input type="number" name="price" value={form.price} onChange={handleChange} min="0" step="0.01" required={!form.is_free}
                  disabled={form.is_free}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:bg-gray-50" />
              </div>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" name="is_free" checked={form.is_free} onChange={handleChange}
                  className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500" />
                <span className="text-sm text-gray-700">This is a free product</span>
              </label>
            </div>

            {/* Media URLs */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
              <h2 className="font-semibold text-gray-900">Media</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Thumbnail URL</label>
                <input type="url" name="thumbnail_url" value={form.thumbnail_url} onChange={handleChange} placeholder="https://..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preview URL</label>
                <input type="url" name="preview_url" value={form.preview_url} onChange={handleChange} placeholder="https://..."
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm" />
              </div>
            </div>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
};

export default ProductForm;
