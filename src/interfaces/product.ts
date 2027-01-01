export interface ProductCategory {
  id: number;
  name: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  images: string[];
  colors: string[];
  sizes?: string[];
  categoryId: number;
  category?: ProductCategory;
  slug: string;
  stock: number;
  active: boolean;
  description: string;
}
