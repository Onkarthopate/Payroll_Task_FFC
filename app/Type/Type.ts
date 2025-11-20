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
  image?: string;
  category?: string | { name?: string };
}