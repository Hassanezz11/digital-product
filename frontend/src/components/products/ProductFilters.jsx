import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../ui/button';

const categories = [
  { name: 'All Categories', slug: '' },
  { name: 'Online Courses', slug: 'courses' },
  { name: 'AI Agents', slug: 'ai-agents' },
  { name: 'Templates', slug: 'templates' },
  { name: 'Design Assets', slug: 'design-assets' },
  { name: 'Photography', slug: 'photography' },
  { name: 'Audio & Music', slug: 'audio-music' },
  { name: 'Business', slug: 'business' },
  { name: 'Marketing', slug: 'marketing' },
];

const productTypes = [
  { name: 'All Types', value: '' },
  { name: 'Courses', value: 'course' },
  { name: 'AI Agents', value: 'ai_agent' },
  { name: 'Templates', value: 'template' },
  { name: 'Software', value: 'software' },
  { name: 'E-Books', value: 'ebook' },
];

const priceOptions = [
  { name: 'All Prices', value: '' },
  { name: 'Free', value: 'free' },
  { name: 'Paid', value: 'paid' },
];

const ratingOptions = [
  { name: '4.5 & up', value: '4.5' },
  { name: '4.0 & up', value: '4.0' },
  { name: '3.5 & up', value: '3.5' },
  { name: '3.0 & up', value: '3.0' },
];

const FilterSection = ({ title, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-100 pb-4 mb-4 last:border-0 last:pb-0 last:mb-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-left mb-3"
      >
        <h4 className="font-semibold text-gray-900">{title}</h4>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        )}
      </button>
      {isOpen && <div className="space-y-2">{children}</div>}
    </div>
  );
};

const ProductFilters = ({ filters, onFilterChange }) => {
  const { category = '', type = '', price = '', rating = '' } = filters;

  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">Filters</h3>
        <button
          onClick={() => onFilterChange({ category: '', type: '', price: '', rating: '' })}
          className="text-sm text-orange-500 hover:text-orange-600"
        >
          Reset
        </button>
      </div>

      {/* Categories */}
      <FilterSection title="Categories">
        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => handleChange('category', cat.slug)}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                category === cat.slug
                  ? 'bg-orange-50 text-orange-600 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Product Type */}
      <FilterSection title="Product Type">
        <div className="space-y-1">
          {productTypes.map((pt) => (
            <button
              key={pt.value}
              onClick={() => handleChange('type', pt.value)}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                type === pt.value
                  ? 'bg-orange-50 text-orange-600 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {pt.name}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Price */}
      <FilterSection title="Price">
        <div className="space-y-1">
          {priceOptions.map((po) => (
            <button
              key={po.value}
              onClick={() => handleChange('price', po.value)}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                price === po.value
                  ? 'bg-orange-50 text-orange-600 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {po.name}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Rating */}
      <FilterSection title="Rating" defaultOpen={false}>
        <div className="space-y-2">
          {ratingOptions.map((ro) => (
            <label
              key={ro.value}
              className="flex items-center space-x-2 cursor-pointer group"
            >
              <input
                type="radio"
                name="rating"
                checked={rating === ro.value}
                onChange={() => handleChange('rating', ro.value)}
                className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-900">
                {ro.name}
              </span>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(parseFloat(ro.value))
                        ? 'text-yellow-400'
                        : 'text-gray-200'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range" defaultOpen={false}>
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <input
              type="number"
              placeholder="Min"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-orange-500"
            />
            <span className="text-gray-400">-</span>
            <input
              type="number"
              placeholder="Max"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-orange-500"
            />
          </div>
          <Button size="sm" className="w-full bg-orange-500 hover:bg-orange-600 text-white">
            Apply
          </Button>
        </div>
      </FilterSection>
    </div>
  );
};

export default ProductFilters;
