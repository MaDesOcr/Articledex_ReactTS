export interface Article {
  id: number;
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  price: number;
  rating: number;
  stock: number;
  brand: string; // éditeur
  favorite?: boolean;
}
export interface Paged<T> {
  products: T[];
  total: number;
  skip: number;
  limit: number;
}
