import { Plus, X } from 'lucide-react';

const SoftwareFields = ({ metadata = {}, onChange }) => {
  const update = (key, value) => onChange({ ...metadata, [key]: value });
  const addToList = (key) => update(key, [...(metadata[key] || []), '']);
  const updateListItem = (key, i, value) => { const list = [...(metadata[key] || [])]; list[i] = value; update(key, list); };
  const removeListItem = (key, i) => update(key, (metadata[key] || []).filter((_, idx) => idx !== i));

  const renderList = (key, label, placeholder) => (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <button type="button" onClick={() => addToList(key)} className="text-xs text-orange-500 hover:text-orange-600 flex items-center">
          <Plus className="w-3 h-3 mr-1" /> Add
        </button>
      </div>
      <div className="space-y-2">
        {(metadata[key] || []).map((item, i) => (
          <div key={i} className="flex items-center space-x-2">
            <input type="text" value={item} onChange={(e) => updateListItem(key, i, e.target.value)} placeholder={placeholder}
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
            <button type="button" onClick={() => removeListItem(key, i)} className="p-1 text-gray-400 hover:text-red-500"><X className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Version</label>
          <input type="text" value={metadata.version || ''} onChange={(e) => update('version', e.target.value)} placeholder="e.g. 2.1.0"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">License Type</label>
          <select value={metadata.license_type || ''} onChange={(e) => update('license_type', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
            <option value="">Select license</option>
            <option value="single">Single Use</option>
            <option value="multi">Multi Use</option>
            <option value="unlimited">Unlimited</option>
            <option value="open_source">Open Source</option>
          </select>
        </div>
      </div>
      {renderList('system_requirements', 'System Requirements', 'e.g. Windows 10+, 4GB RAM')}
      {renderList('platforms', 'Platforms', 'e.g. Windows, macOS, Linux')}
    </div>
  );
};

export default SoftwareFields;
