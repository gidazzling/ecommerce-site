const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  // Products
  PRODUCTS: `${API_BASE_URL}/products`,
  PRODUCT_BY_ID: (id: string) => `${API_BASE_URL}/products/${id}`,
  PRODUCT_CATEGORIES: `${API_BASE_URL}/products/meta/categories`,
  
  // Banners
  BANNERS: `${API_BASE_URL}/banners`,
  ADMIN_BANNERS: `${API_BASE_URL}/banners/admin`,
  BANNER_BY_ID: (id: string) => `${API_BASE_URL}/banners/${id}`,
  
  // Admin
  ADMIN_LOGIN: `${API_BASE_URL}/admin/login`,
  ADMIN_VERIFY: `${API_BASE_URL}/admin/verify`,
  
  // Health
  HEALTH: `${API_BASE_URL}/health`
};

// Request helper functions
export const createAuthHeaders = (token?: string) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

export const handleApiError = (error: any): string => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }
  if (error.message) {
    return error.message;
  }
  return 'An unexpected error occurred';
};