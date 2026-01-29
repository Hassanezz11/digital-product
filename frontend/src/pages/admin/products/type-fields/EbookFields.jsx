import { Plus, X } from 'lucide-react';

const EbookFields = ({ metadata = {}, onChange }) => {
  const update = (key, value) => onChange({ ...metadata, [key]: value });
  const addToList = (key) => update(key, [...(metadata[key] || []), '']);
  const updateListItem = (key, i, value) => { const list = [...(metadata[key] || [])]; list[i] = value; update(key, list); };
  const removeListItem = (key, i) => update(key, (metadata[key] || []).filter((_, idx) => idx !== i));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
          <input type="text" value={metadata.author || ''} onChange={(e) => update('author', e.target.value)} placeholder="Author name"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Page Count</label>
          <input type="number" value={metadata.page_count || ''} onChange={(e) => update('page_count', e.target.value)} placeholder="e.g. 250"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Format</label>
        <select value={metadata.format || ''} onChange={(e) => update('format', e.target.value)}
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
          <option value="">Select format</option>
          <option value="pdf">PDF</option>
          <option value="epub">EPUB</option>
          <option value="both">PDF + EPUB</option>
        </select>
      </div>
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="block text-sm font-medium text-gray-700">Table of Contents</label>
          <button type="button" onClick={() => addToList('table_of_contents')} className="text-xs text-orange-500 hover:text-orange-600 flex items-center">
            <Plus className="w-3 h-3 mr-1" /> Add Chapter
          </button>
        </div>
        <div className="space-y-2">
          {(metadata.table_of_contents || []).map((item, i) => (
            <div key={i} className="flex items-center space-x-2">
              <input type="text" value={item} onChange={(e) => updateListItem('table_of_contents', i, e.target.value)} placeholder="Chapter title"
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
              <button type="button" onClick={() => removeListItem('table_of_contents', i)} className="p-1 text-gray-400 hover:text-red-500"><X className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EbookFields;
