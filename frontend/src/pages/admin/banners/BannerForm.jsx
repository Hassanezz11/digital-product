import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import { bannerService } from '../../../services/bannerService';
import { Button } from '../../../components/ui/button';
import { ArrowLeft, Loader2, Save, Upload, X } from 'lucide-react';

const BannerForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const fileRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    title: '',
    subtitle: '',
    image_url: '',
    button_text: '',
    button_url: '',
    is_active: true,
    start_date: '',
    end_date: '',
    order_index: 0,
  });

  useEffect(() => {
    if (isEdit) {
      setLoading(true);
      bannerService.get(id).then(res => {
        const banner = res.banner;
        setForm({
          title: banner.title || '',
          subtitle: banner.subtitle || '',
          image_url: banner.image_url || '',
          button_text: banner.button_text || '',
          button_url: banner.button_url || '',
          is_active: banner.is_active !== false,
          start_date: banner.start_date || '',
          end_date: banner.end_date || '',
          order_index: banner.order_index || 0,
        });
      }).catch(() => {
        alert('Failed to load banner');
        navigate('/admin/banners');
      }).finally(() => setLoading(false));
    }
  }, [id, isEdit, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const result = await bannerService.uploadImage(file);
      setForm(prev => ({ ...prev, image_url: result.url }));
    } catch (err) {
      alert('Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});

    try {
      const data = {
        ...form,
        order_index: parseInt(form.order_index) || 0,
        start_date: form.start_date || null,
        end_date: form.end_date || null,
      };

      if (isEdit) {
        await bannerService.update(id, data);
      } else {
        await bannerService.create(data);
      }
      navigate('/admin/banners');
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        alert(err.response?.data?.message || 'Failed to save banner');
      }
    } finally {
      setSaving(false);
    }
  };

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
      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button type="button" onClick={() => navigate('/admin/banners')} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{isEdit ? 'Edit Banner' : 'New Banner'}</h1>
              <p className="text-gray-500 text-sm mt-1">{isEdit ? 'Update banner details' : 'Create a new promotional banner'}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button type="button" variant="outline" onClick={() => navigate('/admin/banners')}>Cancel</Button>
            <Button type="submit" disabled={saving} className="bg-orange-500 hover:bg-orange-600 text-white">
              {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
              {isEdit ? 'Update' : 'Create'}
            </Button>
          </div>
        </div>

        {/* Image */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Banner Image</h2>

          {form.image_url ? (
            <div className="relative">
              <img src={form.image_url} alt="" className="w-full h-48 object-cover rounded-lg" />
              <button type="button" onClick={() => setForm(prev => ({ ...prev, image_url: '' }))}
                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center cursor-pointer hover:border-orange-400">
              {uploading ? (
                <Loader2 className="w-8 h-8 text-orange-500 animate-spin mx-auto" />
              ) : (
                <>
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Click to upload banner image</p>
                  <p className="text-xs text-gray-400 mt-1">Recommended: 1920x600px</p>
                </>
              )}
            </div>
          )}
          <input ref={fileRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Content</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input type="text" name="title" value={form.title} onChange={handleChange} required
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title[0]}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
            <input type="text" name="subtitle" value={form.subtitle} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label>
              <input type="text" name="button_text" value={form.button_text} onChange={handleChange} placeholder="e.g. Shop Now"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Button URL</label>
              <input type="text" name="button_url" value={form.button_url} onChange={handleChange} placeholder="/products"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
          </div>
        </div>

        {/* Scheduling */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Scheduling</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input type="date" name="start_date" value={form.start_date} onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input type="date" name="end_date" value={form.end_date} onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
            <input type="number" name="order_index" value={form.order_index} onChange={handleChange} min="0"
              className="w-32 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>

          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange}
              className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500" />
            <span className="text-sm text-gray-700">Active</span>
          </label>
        </div>
      </form>
    </AdminLayout>
  );
};

export default BannerForm;
