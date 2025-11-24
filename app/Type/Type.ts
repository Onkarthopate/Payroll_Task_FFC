export interface LoginForm {
  email: string;
  password: string;
}

export interface Product {
  id: string | number;
  name: string;
  price: number;
  image: string;
  quantity?: number;
  discount?: number;
  category?: string[];
  tags?: string[];
  images?: { imageDetails?: { path: string } }[];
  [key: string]: any;
}

export interface CartItem {
  id: string | number;
  name: string;
  price: number;
  discount?: number;
  quantity: number;
  images?: { imageDetails?: { path: string } }[];
  category?: string | { name?: string };
}

export interface CategoryImage {
  id: number;
  images?: { imageDetails?: { path: string } }[];
}

export interface Category {
  id: number;
  name: string;
  image: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  images?: { imageDetails?: { path: string } }[];
}

export interface CategoryListResponse {
  count: number;
  rows: Category[];
}
