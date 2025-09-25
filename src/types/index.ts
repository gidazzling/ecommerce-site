export interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  imageURL: string;
  category: string;
  featured?: boolean;
  inStock?: boolean;
  stock?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Banner {
  _id: string;
  title: string;
  subtitle?: string;
  description?: string;
  imageURL: string;
  buttonText?: string;
  buttonLink?: string;
  isActive?: boolean;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Admin {
  username: string;
  role: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface ProductsResponse {
  success: boolean;
  products: Product[];
  pagination: {
    page: number;
    pages: number;
    total: number;
  };
}