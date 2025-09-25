import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { apiService } from '../../services/api';
import type { Banner } from '../../types';

interface BannerFormProps {
  banner?: Banner | null;
  token: string;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const BannerForm: React.FC<BannerFormProps> = ({
  banner,
  token,
  isOpen,
  onClose,
  onSuccess
}) => {
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    description: '',
    imageURL: '',
    buttonText: 'Shop Now',
    buttonLink: '#products',
    order: '0',
    isActive: true
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (banner) {
      setFormData({
        title: banner.title || '',
        subtitle: banner.subtitle || '',
        description: banner.description || '',
        imageURL: banner.imageURL || '',
        buttonText: banner.buttonText || 'Shop Now',
        buttonLink: banner.buttonLink || '#products',
        order: banner.order?.toString() || '0',
        isActive: banner.isActive !== undefined ? banner.isActive : true
      });
    } else {
      setFormData({
        title: '',
        subtitle: '',
        description: '',
        imageURL: '',
        buttonText: 'Shop Now',
        buttonLink: '#products',
        order: '0',
        isActive: true
      });
    }
    setErrors({});
  }, [banner, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Banner title is required';
    }

    if (!formData.imageURL.trim()) {
      newErrors.imageURL = 'Image URL is required';
    } else if (!/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(formData.imageURL)) {
      newErrors.imageURL = 'Please provide a valid image URL';
    }

    if (formData.order && (isNaN(Number(formData.order)) || Number(formData.order) < 0)) {
      newErrors.order = 'Order must be a valid number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const bannerData = {
        title: formData.title.trim(),
        subtitle: formData.subtitle.trim() || undefined,
        description: formData.description.trim() || undefined,
        imageURL: formData.imageURL.trim(),
        buttonText: formData.buttonText.trim() || 'Shop Now',
        buttonLink: formData.buttonLink.trim() || '#products',
        order: Number(formData.order) || 0,
        isActive: formData.isActive
      };

      if (banner) {
        await apiService.updateBanner(banner._id, bannerData, token);
      } else {
        await apiService.createBanner(bannerData, token);
      }

      onSuccess();
    } catch (error) {
      console.error('Error saving banner:', error);
      setErrors({ general: 'Failed to save banner. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string | boolean | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={banner ? 'Edit Banner' : 'Add New Banner'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errors.general && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 text-sm">{errors.general}</p>
          </div>
        )}

        <Input
          label="Banner Title"
          value={formData.title}
          onChange={(e) => handleInputChange('title', e.target.value)}
          error={errors.title}
          placeholder="Enter banner title"
          required
        />

        <Input
          label="Subtitle (Optional)"
          value={formData.subtitle}
          onChange={(e) => handleInputChange('subtitle', e.target.value)}
          placeholder="Enter banner subtitle"
        />

        <Textarea
          label="Description (Optional)"
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder="Enter banner description"
          rows={3}
        />

        <Input
          label="Image URL"
          type="url"
          value={formData.imageURL}
          onChange={(e) => handleInputChange('imageURL', e.target.value)}
          error={errors.imageURL}
          placeholder="https://example.com/banner-image.jpg"
          helperText="Provide a direct link to the banner image (JPG, PNG, GIF, WebP). Recommended size: 1920x600px"
          required
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Button Text"
            value={formData.buttonText}
            onChange={(e) => handleInputChange('buttonText', e.target.value)}
            placeholder="Shop Now"
          />

          <Input
            label="Button Link"
            value={formData.buttonLink}
            onChange={(e) => handleInputChange('buttonLink', e.target.value)}
            placeholder="#products"
            helperText="Use '#products' to link to products section"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Display Order"
            type="number"
            min="0"
            value={formData.order}
            onChange={(e) => handleInputChange('order', e.target.value)}
            error={errors.order}
            placeholder="0"
            helperText="Lower numbers appear first"
          />

          <div className="flex items-center space-x-3 pt-6">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive}
              onChange={(e) => handleInputChange('isActive', e.target.checked)}
              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
            />
            <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
              Show banner on website
            </label>
          </div>
        </div>

        {/* Image Preview */}
        {formData.imageURL && !/\s/.test(formData.imageURL) && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Banner Preview
            </label>
            <div className="w-full h-32 border-2 border-gray-200 rounded-lg overflow-hidden">
              <img
                src={formData.imageURL}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
          </div>
        )}

        <div className="flex space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={loading}
            className="flex-1"
          >
            {banner ? 'Update Banner' : 'Create Banner'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};