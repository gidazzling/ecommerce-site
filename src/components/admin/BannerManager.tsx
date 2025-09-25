import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';
import { Button } from '../ui/Button';
import { Loading } from '../ui/Loading';
import { BannerForm } from './BannerForm';
import { apiService } from '../../services/api';
import type { Banner } from '../../types';

interface BannerManagerProps {
  token: string;
}

export const BannerManager: React.FC<BannerManagerProps> = ({ token }) => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);

  const fetchBanners = async () => {
    try {
      setLoading(true);
      const response = await apiService.getAdminBanners(token);
      
      if (response.success) {
        setBanners(response.banners);
      }
    } catch (error) {
      console.error('Error fetching banners:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, [token]);

  const handleDelete = async (bannerId: string) => {
    if (!confirm('Are you sure you want to delete this banner?')) {
      return;
    }

    try {
      await apiService.deleteBanner(bannerId, token);
      await fetchBanners();
    } catch (error) {
      console.error('Error deleting banner:', error);
      alert('Failed to delete banner');
    }
  };

  const handleToggleActive = async (banner: Banner) => {
    try {
      await apiService.updateBanner(banner._id, { isActive: !banner.isActive }, token);
      await fetchBanners();
    } catch (error) {
      console.error('Error updating banner:', error);
      alert('Failed to update banner');
    }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingBanner(null);
    fetchBanners();
  };

  const handleEdit = (banner: Banner) => {
    setEditingBanner(banner);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingBanner(null);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loading size="lg" text="Loading banners..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Banner Management</h2>
          <p className="text-gray-600">Manage your store's banner images and content</p>
        </div>
        <Button onClick={handleAddNew}>
          <Plus className="w-4 h-4 mr-2" />
          Add Banner
        </Button>
      </div>

      {/* Banners Grid */}
      {banners.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No banners found.</p>
          <Button onClick={handleAddNew} className="mt-4">
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Banner
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {banners.map((banner) => (
            <div key={banner._id} className="bg-white border rounded-lg overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                {/* Banner Image */}
                <div className="lg:w-1/3">
                  <div className="aspect-video lg:aspect-square relative">
                    <img
                      src={banner.imageURL}
                      alt={banner.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=400';
                      }}
                    />
                    <div className={`absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-medium ${
                      banner.isActive
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {banner.isActive ? 'Active' : 'Inactive'}
                    </div>
                  </div>
                </div>

                {/* Banner Content */}
                <div className="lg:w-2/3 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {banner.title}
                      </h3>
                      {banner.subtitle && (
                        <h4 className="text-lg text-gray-600 mb-2">
                          {banner.subtitle}
                        </h4>
                      )}
                      {banner.description && (
                        <p className="text-gray-600 mb-4">
                          {banner.description}
                        </p>
                      )}
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Button: "{banner.buttonText}"</span>
                        <span>Order: {banner.order}</span>
                        <span>Link: {banner.buttonLink}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleToggleActive(banner)}
                    >
                      {banner.isActive ? (
                        <>
                          <EyeOff className="w-4 h-4 mr-2" />
                          Hide
                        </>
                      ) : (
                        <>
                          <Eye className="w-4 h-4 mr-2" />
                          Show
                        </>
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(banner)}
                    >
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(banner._id)}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Banner Form Modal */}
      {showForm && (
        <BannerForm
          banner={editingBanner}
          token={token}
          isOpen={showForm}
          onClose={() => {
            setShowForm(false);
            setEditingBanner(null);
          }}
          onSuccess={handleFormSuccess}
        />
      )}
    </div>
  );
};