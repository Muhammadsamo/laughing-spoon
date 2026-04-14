export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | 'rating';

export interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  sortOption: SortOption;
  currentPage: number;
}
