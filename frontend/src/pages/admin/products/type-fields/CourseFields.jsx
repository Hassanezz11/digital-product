import { Plus, X } from 'lucide-react';

const CourseFields = ({ metadata = {}, onChange }) => {
  const update = (key, value) => onChange({ ...metadata, [key]: value });

  const addToList = (key) => {
    const list = metadata[key] || [];
    update(key, [...list, '']);
  };

  const updateListItem = (key, index, value) => {
    const list = [...(metadata[key] || [])];
    list[index] = value;
    update(key, list);
  };

  const removeListItem = (key, index) => {
    update(key, (metadata[key] || []).filter((_, i) => i !== index));
  };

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
            <input
              type="text"
              value={item}
              onChange={(e) => updateListItem(key, i, e.target.value)}
              placeholder={placeholder}
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button type="button" onClick={() => removeListItem(key, i)} className="p-1 text-gray-400 hover:text-red-500">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Instructor</label>
        <input
          type="text"
          value={metadata.instructor || ''}
          onChange={(e) => update('instructor', e.target.value)}
          placeholder="Instructor name"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
        <input
          type="text"
          value={metadata.duration || ''}
          onChange={(e) => update('duration', e.target.value)}
          placeholder="e.g. 12 hours"
          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>
      {renderList('learning_points', 'Learning Points', 'What students will learn...')}
      {renderList('requirements', 'Requirements', 'Prerequisite...')}
    </div>
  );
};

export default CourseFields;
