import { useState, useRef } from 'react';
import { Upload, X, Loader2, GripVertical } from 'lucide-react';
import { productService } from '../../services/productService';

const ImageUploader = ({ images = [], onChange, single = false }) => {
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const handleFiles = async (files) => {
    setUploading(true);
    try {
      const uploads = Array.from(files);
      for (const file of uploads) {
        const result = await productService.uploadImage(file);
        const newImage = {
          image_url: result.url,
          alt_text: '',
          is_primary: images.length === 0,
        };
        if (single) {
          onChange([newImage]);
        } else {
          onChange([...images, newImage]);
        }
      }
    } catch (err) {
      console.error('Upload failed:', err);
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
  };

  const removeImage = (index) => {
    const updated = images.filter((_, i) => i !== index);
    if (updated.length > 0 && !updated.some(img => img.is_primary)) {
      updated[0].is_primary = true;
    }
    onChange(updated);
  };

  const setPrimary = (index) => {
    const updated = images.map((img, i) => ({ ...img, is_primary: i === index }));
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {/* Drop zone */}
      <div
        onClick={() => fileRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center cursor-pointer hover:border-orange-400 transition-colors"
      >
        {uploading ? (
          <Loader2 className="w-6 h-6 text-orange-500 animate-spin mx-auto" />
        ) : (
          <>
            <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-500">Click or drag images here</p>
            <p className="text-xs text-gray-400 mt-1">JPEG, PNG, WebP up to 5MB</p>
          </>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple={!single}
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
      </div>

      {/* Preview grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((img, i) => (
            <div key={i} className={`relative group rounded-lg overflow-hidden border-2 ${img.is_primary ? 'border-orange-500' : 'border-gray-200'}`}>
              <img src={img.image_url} alt={img.alt_text || ''} className="w-full h-24 object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                {!single && !img.is_primary && (
                  <button type="button" onClick={() => setPrimary(i)} className="text-xs bg-white text-gray-700 px-2 py-1 rounded">
                    Primary
                  </button>
                )}
                <button type="button" onClick={() => removeImage(i)} className="p-1 bg-red-500 text-white rounded">
                  <X className="w-3 h-3" />
                </button>
              </div>
              {img.is_primary && (
                <span className="absolute top-1 left-1 text-[10px] bg-orange-500 text-white px-1.5 py-0.5 rounded">Primary</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
