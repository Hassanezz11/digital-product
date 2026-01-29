import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import { bannerService } from '../../../services/bannerService';
import { Button } from '../../../components/ui/button';
import { Plus, Edit, Trash2, GripVertical, Loader2, ToggleLeft, ToggleRight } from 'lucide-react';

const BannerList = () => {
  const navigate = useNavigate();
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchBanners = async () => {
    setLoading(true);
    try {
      const res = await bannerService.adminGetAll();
      setBanners(res.banners || res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBanners(); }, []);

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await bannerService.delete(deleteTarget.id);
      setDeleteTarget(null);
      fetchBanners();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete banner');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleToggleActive = async (banner) => {
    try {
      await bannerService.toggleActive(banner.id);
      fetchBanners();
    } catch (err) {
      alert('Failed to update banner');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Banners</h1>
            <p className="text-gray-500 text-sm mt-1">Manage homepage banners and promotions</p>
          </div>
          <Button onClick={() => navigate('/admin/banners/new')} className="bg-orange-500 hover:bg-orange-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Add Banner
          </Button>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-48">
              <Loader2 className="w-6 h-6 text-orange-500 animate-spin" />
            </div>
          ) : banners.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>No banners yet</p>
              <button onClick={() => navigate('/admin/banners/new')} className="text-orange-500 hover:underline mt-2">
                Create your first banner
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {banners.map((banner) => (
                <div key={banner.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
                  <div className="flex items-center space-x-4">
                    <GripVertical className="w-4 h-4 text-gray-300 cursor-grab" />
                    {banner.image_url ? (
                      <img src={banner.image_url} alt="" className="w-24 h-14 rounded-lg object-cover" />
                    ) : (
                      <div className="w-24 h-14 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 text-xs">No image</div>
                    )}
                    <div>
                      <p className="font-medium text-gray-900">{banner.title}</p>
                      <p className="text-sm text-gray-500">{banner.subtitle || 'No subtitle'}</p>
                      {banner.button_text && (
                        <p className="text-xs text-orange-500 mt-1">{banner.button_text} → {banner.button_url}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <StatusBadge status={banner.is_active ? 'active' : 'inactive'} />
                    <button onClick={() => handleToggleActive(banner)} className="p-1.5 text-gray-400 hover:text-orange-500 rounded">
                      {banner.is_active ? <ToggleRight className="w-5 h-5 text-green-500" /> : <ToggleLeft className="w-5 h-5" />}
                    </button>
                    <button onClick={() => navigate(`/admin/banners/${banner.id}/edit`)} className="p-1.5 text-gray-400 hover:text-orange-500 rounded">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => setDeleteTarget(banner)} className="p-1.5 text-gray-400 hover:text-red-500 rounded">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
        title="Delete Banner"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
      />
    </AdminLayout>
  );
};

export default BannerList;
