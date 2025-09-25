import { API_ENDPOINTS, createAuthHeaders, handleApiError } from '../config/api';
import type { Product, Banner, Admin, ProductsResponse } from '../types';

class ApiService {
  // Products
  async getProducts(params?: {
    category?: string;
    featured?: boolean;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<ProductsResponse> {
    const searchParams = new URLSearchParams();
    
    if (params?.category) searchParams.append('category', params.category);
    if (params?.featured) searchParams.append('featured', 'true');
    if (params?.search) searchParams.append('search', params.search);
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());

    const url = `${API_ENDPOINTS.PRODUCTS}?${searchParams.toString()}`;
    
    try {
      const response = await fetch(url, {
        headers: createAuthHeaders(),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  async getProduct(id: string): Promise<{ success: boolean; product: Product }> {
    try {
      const response = await fetch(API_ENDPOINTS.PRODUCT_BY_ID(id), {
        headers: createAuthHeaders(),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  async createProduct(product: Omit<Product, '_id'>, token: string): Promise<{ success: boolean; product: Product }> {
    try {
      const response = await fetch(API_ENDPOINTS.PRODUCTS, {
        method: 'POST',
        headers: createAuthHeaders(token),
        body: JSON.stringify(product),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  async updateProduct(id: string, product: Partial<Product>, token: string): Promise<{ success: boolean; product: Product }> {
    try {
      const response = await fetch(API_ENDPOINTS.PRODUCT_BY_ID(id), {
        method: 'PUT',
        headers: createAuthHeaders(token),
        body: JSON.stringify(product),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  async deleteProduct(id: string, token: string): Promise<{ success: boolean }> {
    try {
      const response = await fetch(API_ENDPOINTS.PRODUCT_BY_ID(id), {
        method: 'DELETE',
        headers: createAuthHeaders(token),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Banners
  async getBanners(): Promise<{ success: boolean; banners: Banner[] }> {
    try {
      const response = await fetch(API_ENDPOINTS.BANNERS, {
        headers: createAuthHeaders(),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  async getAdminBanners(token: string): Promise<{ success: boolean; banners: Banner[] }> {
    try {
      const response = await fetch(API_ENDPOINTS.ADMIN_BANNERS, {
        headers: createAuthHeaders(token),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  async createBanner(banner: Omit<Banner, '_id'>, token: string): Promise<{ success: boolean; banner: Banner }> {
    try {
      const response = await fetch(API_ENDPOINTS.BANNERS, {
        method: 'POST',
        headers: createAuthHeaders(token),
        body: JSON.stringify(banner),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  async updateBanner(id: string, banner: Partial<Banner>, token: string): Promise<{ success: boolean; banner: Banner }> {
    try {
      const response = await fetch(API_ENDPOINTS.BANNER_BY_ID(id), {
        method: 'PUT',
        headers: createAuthHeaders(token),
        body: JSON.stringify(banner),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  async deleteBanner(id: string, token: string): Promise<{ success: boolean }> {
    try {
      const response = await fetch(API_ENDPOINTS.BANNER_BY_ID(id), {
        method: 'DELETE',
        headers: createAuthHeaders(token),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Admin
  async loginAdmin(username: string, password: string): Promise<{ success: boolean; token: string; admin: Admin }> {
    try {
      const response = await fetch(API_ENDPOINTS.ADMIN_LOGIN, {
        method: 'POST',
        headers: createAuthHeaders(),
        body: JSON.stringify({ username, password }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  async verifyAdmin(token: string): Promise<{ success: boolean; admin: Admin }> {
    try {
      const response = await fetch(API_ENDPOINTS.ADMIN_VERIFY, {
        headers: createAuthHeaders(token),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }
}

export const apiService = new ApiService();