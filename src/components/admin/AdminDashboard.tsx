import React, { useState } from 'react';
import { Package, Image, BarChart3, Settings, LogOut } from 'lucide-react';
import { ProductManager } from './ProductManager';
import { BannerManager } from './BannerManager';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import type { Admin } from '../../types';

interface AdminDashboardProps {
  admin: Admin;
  token: string;
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

type ActiveTab = 'products' | 'banners' | 'analytics' | 'settings';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  admin,
  token,
  isOpen,
  onClose,
  onLogout
}) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('products');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const tabs = [
    { id: 'products', label: 'Products', icon: Package },
    { id: 'banners', label: 'Banners', icon: Image },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const handleLogout = () => {
    setShowLogoutConfirm(false);
    onLogout();
    onClose();
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'products':
        return <ProductManager token={token} />;
      case 'banners':
        return <BannerManager token={token} />;
      case 'analytics':
        return (
          <div className="text-center py-12">
            <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Analytics Dashboard</h3>
            <p className="text-gray-600">Analytics and reporting features coming soon.</p>
          </div>
        );
      case 'settings':
        return (
          <div className="text-center py-12">
            <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Settings</h3>
            <p className="text-gray-600">Store settings and configuration options coming soon.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} size="xl">
        <div className="flex h-[600px]">
          {/* Sidebar */}
          <div className="w-64 bg-gray-50 border-r">
            {/* Header */}
            <div className="p-4 border-b bg-white">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-semibold">
                    {admin.username.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Welcome back!</h3>
                  <p className="text-sm text-gray-600">{admin.username}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="p-4">
              <ul className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <li key={tab.id}>
                      <button
                        onClick={() => setActiveTab(tab.id as ActiveTab)}
                        className={`w-full text-left px-3 py-2 rounded-lg flex items-center space-x-3 transition-colors ${
                          activeTab === tab.id
                            ? 'bg-blue-50 text-blue-600 border border-blue-200'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{tab.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Logout Button */}
              <div className="mt-8 pt-4 border-t">
                <button
                  onClick={() => setShowLogoutConfirm(true)}
                  className="w-full text-left px-3 py-2 rounded-lg flex items-center space-x-3 text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-hidden">
            <div className="h-full overflow-y-auto p-6">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </Modal>

      {/* Logout Confirmation */}
      <Modal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        title="Confirm Logout"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to logout from the admin panel?
          </p>
          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={() => setShowLogoutConfirm(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleLogout}
              className="flex-1"
            >
              Logout
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};