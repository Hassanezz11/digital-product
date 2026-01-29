import { useState, useEffect } from 'react';
import AdminLayout from '../../../components/admin/AdminLayout';
import { settingsService } from '../../../services/settingsService';
import { Button } from '../../../components/ui/button';
import { Loader2, Save, RefreshCw, Settings as SettingsIcon, Info, Share2 } from 'lucide-react';

const TABS = [
  { id: 'general', label: 'General', icon: SettingsIcon },
  { id: 'about', label: 'About Page', icon: Info },
  { id: 'social', label: 'Social Links', icon: Share2 },
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [initializing, setInitializing] = useState(false);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const res = await settingsService.adminGetAll();
      // Flatten grouped settings into a single object keyed by key
      const flat = {};
      Object.values(res.settings || {}).forEach(group => {
        group.forEach(s => { flat[s.key] = s; });
      });
      setSettings(flat);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSettings(); }, []);

  const handleChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: { ...prev[key], value },
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updates = Object.values(settings)
        .filter(s => s.group === activeTab)
        .map(s => ({ key: s.key, value: s.value }));
      await settingsService.bulkUpdate(updates);
      alert('Settings saved successfully');
    } catch (err) {
      alert('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleInitDefaults = async () => {
    setInitializing(true);
    try {
      await settingsService.initDefaults();
      fetchSettings();
    } catch (err) {
      alert('Failed to initialize defaults');
    } finally {
      setInitializing(false);
    }
  };

  const renderField = (setting) => {
    if (!setting) return null;

    const { key, value, type, label } = setting;

    if (type === 'textarea') {
      return (
        <div key={key}>
          <label className="block text-sm font-medium text-gray-700 mb-1">{label || key}</label>
          <textarea
            value={value || ''}
            onChange={(e) => handleChange(key, e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      );
    }

    if (type === 'boolean') {
      return (
        <div key={key}>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={value === 'true' || value === true}
              onChange={(e) => handleChange(key, e.target.checked ? 'true' : 'false')}
              className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
            />
            <span className="text-sm text-gray-700">{label || key}</span>
          </label>
        </div>
      );
    }

    return (
      <div key={key}>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label || key}</label>
        <input
          type={type === 'number' ? 'number' : 'text'}
          value={value || ''}
          onChange={(e) => handleChange(key, e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>
    );
  };

  const tabSettings = Object.values(settings).filter(s => s.group === activeTab);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-500 text-sm mt-1">Manage your site configuration</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={handleInitDefaults} disabled={initializing}>
              {initializing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <RefreshCw className="w-4 h-4 mr-2" />}
              Init Defaults
            </Button>
            <Button onClick={handleSave} disabled={saving} className="bg-orange-500 hover:bg-orange-600 text-white">
              {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
              Save Changes
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-3 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
          </div>
        ) : tabSettings.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
            <p className="text-gray-500">No settings found for this section.</p>
            <button onClick={handleInitDefaults} className="text-orange-500 hover:underline mt-2">
              Initialize default settings
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="space-y-6 max-w-2xl">
              {tabSettings.map(renderField)}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Settings;
