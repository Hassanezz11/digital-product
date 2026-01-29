import { Plus, X } from 'lucide-react';

const SubscriptionFields = ({ metadata = {}, onChange }) => {
  const update = (key, value) => onChange({ ...metadata, [key]: value });
  const addToList = (key) => update(key, [...(metadata[key] || []), '']);
  const updateListItem = (key, i, value) => { const list = [...(metadata[key] || [])]; list[i] = value; update(key, list); };
  const removeListItem = (key, i) => update(key, (metadata[key] || []).filter((_, idx) => idx !== i));

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Billing Cycle</label>
        <select value={metadata.billing_cycle || ''} onChange={(e) => update('billing_cycle', e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
          <option value="">Select cycle</option>
          <option value="monthly">Monthly</option>
          <option value="quarterly">Quarterly</option>
          <option value="yearly">Yearly</option>
          <option value="lifetime">Lifetime</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Renewal Info</label>
        <textarea value={metadata.renewal_info || ''} onChange={(e) => update('renewal_info', e.target.value)}
          rows={3} placeholder="Renewal and cancellation details..."
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
      </div>
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="block text-sm font-medium text-gray-700">Features</label>
          <button type="button" onClick={() => addToList('features_per_tier')} className="text-xs text-orange-500 hover:text-orange-600 flex items-center">
            <Plus className="w-3 h-3 mr-1" /> Add Feature
          </button>
        </div>
        <div className="space-y-2">
          {(metadata.features_per_tier || []).map((item, i) => (
            <div key={i} className="flex items-center space-x-2">
              <input type="text" value={item} onChange={(e) => updateListItem('features_per_tier', i, e.target.value)} placeholder="Feature included..."
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
              <button type="button" onClick={() => removeListItem('features_per_tier', i)} className="p-1 text-gray-400 hover:text-red-500"><X className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubscriptionFields;
