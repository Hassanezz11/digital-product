import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import { couponService } from '../../../services/couponService';
import { Button } from '../../../components/ui/button';
import { ArrowLeft, Loader2, Save } from 'lucide-react';

const CouponForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    code: '',
    discount_type: 'percentage',
    discount_value: '',
    min_order_amount: '',
    max_uses: '',
    valid_from: '',
    valid_until: '',
    is_active: true,
  });

  useEffect(() => {
    if (isEdit) {
      setLoading(true);
      couponService.get(id).then(res => {
        const coupon = res.coupon;
        setForm({
          code: coupon.code || '',
          discount_type: coupon.discount_type || 'percentage',
          discount_value: coupon.discount_value || '',
          min_order_amount: coupon.min_order_amount || '',
          max_uses: coupon.max_uses || '',
          valid_from: coupon.valid_from || '',
          valid_until: coupon.valid_until || '',
          is_active: coupon.is_active !== false,
        });
      }).catch(() => {
        alert('Failed to load coupon');
        navigate('/admin/coupons');
      }).finally(() => setLoading(false));
    }
  }, [id, isEdit, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const generateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
    setForm(prev => ({ ...prev, code }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});

    try {
      const data = {
        ...form,
        discount_value: parseFloat(form.discount_value) || 0,
        min_order_amount: form.min_order_amount ? parseFloat(form.min_order_amount) : null,
        max_uses: form.max_uses ? parseInt(form.max_uses) : null,
        valid_from: form.valid_from || null,
        valid_until: form.valid_until || null,
      };

      if (isEdit) {
        await couponService.update(id, data);
      } else {
        await couponService.create(data);
      }
      navigate('/admin/coupons');
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        alert(err.response?.data?.message || 'Failed to save coupon');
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
      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button type="button" onClick={() => navigate('/admin/coupons')} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{isEdit ? 'Edit Coupon' : 'New Coupon'}</h1>
              <p className="text-gray-500 text-sm mt-1">{isEdit ? 'Update coupon details' : 'Create a discount coupon'}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button type="button" variant="outline" onClick={() => navigate('/admin/coupons')}>Cancel</Button>
            <Button type="submit" disabled={saving} className="bg-orange-500 hover:bg-orange-600 text-white">
              {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
              {isEdit ? 'Update' : 'Create'}
            </Button>
          </div>
        </div>

        {/* Code */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Coupon Code</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Code *</label>
            <div className="flex space-x-2">
              <input type="text" name="code" value={form.code} onChange={handleChange} required
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg font-mono uppercase focus:outline-none focus:ring-2 focus:ring-orange-500" />
              <Button type="button" variant="outline" onClick={generateCode}>Generate</Button>
            </div>
            {errors.code && <p className="text-red-500 text-xs mt-1">{errors.code[0]}</p>}
          </div>

          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange}
              className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500" />
            <span className="text-sm text-gray-700">Active</span>
          </label>
        </div>

        {/* Discount */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Discount</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select name="discount_type" value={form.discount_type} onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (MAD)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Value *</label>
              <input type="number" name="discount_value" value={form.discount_value} onChange={handleChange} min="0" step="0.01" required
                placeholder={form.discount_type === 'percentage' ? 'e.g. 10' : 'e.g. 50'}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
              {errors.discount_value && <p className="text-red-500 text-xs mt-1">{errors.discount_value[0]}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Order Amount</label>
            <input type="number" name="min_order_amount" value={form.min_order_amount} onChange={handleChange} min="0" step="0.01"
              placeholder="No minimum"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>
        </div>

        {/* Limits */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Usage Limits</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Uses</label>
            <input type="number" name="max_uses" value={form.max_uses} onChange={handleChange} min="1"
              placeholder="Unlimited"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Valid From</label>
              <input type="date" name="valid_from" value={form.valid_from} onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Valid Until</label>
              <input type="date" name="valid_until" value={form.valid_until} onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
};

export default CouponForm;
