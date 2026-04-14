import { createContext, useContext, useReducer, useEffect, useCallback, useMemo, ReactNode } from 'react';
import { Product, ProductState, SortOption } from '../types';

interface ProductContextType extends ProductState {
  filteredProducts: Product[];
  totalFiltered: number;
  totalPages: number;
  setSearch: (term: string) => void;
  setSort: (option: SortOption) => void;
  setPage: (page: number) => void;
  retry: () => void;
}

const ProductContext = createContext<ProductContextType | null>(null);

const ITEMS_PER_PAGE = 12;

const initialState: ProductState = {
  products: [],
  loading: true,
  error: null,
  searchTerm: '',
  sortOption: 'default',
  currentPage: 1,
};

type ProductAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: Product[] }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_SORT'; payload: SortOption }
  | { type: 'SET_PAGE'; payload: number };

function productReducer(state: ProductState, action: ProductAction): ProductState {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, products: action.payload, error: null };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'SET_SEARCH':
      return { ...state, searchTerm: action.payload, currentPage: 1 };
    case 'SET_SORT':
      return { ...state, sortOption: action.payload, currentPage: 1 };
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    default:
      return state;
  }
}

function getFilteredAndSorted(products: Product[], searchTerm: string, sortOption: SortOption): Product[] {
  let result = [...products];

  // Filter by search
  if (searchTerm.trim()) {
    const term = searchTerm.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
  }

  // Sort
  switch (sortOption) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'name-desc':
      result.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case 'rating':
      result.sort((a, b) => b.rating.rate - a.rating.rate);
      break;
    default:
      break;
  }

  return result;
}

export function ProductProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(productReducer, initialState);

  const fetchProducts = useCallback(async () => {
    dispatch({ type: 'FETCH_START' });
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: Failed to fetch products`);
      }
      const data: Product[] = await response.json();
      dispatch({ type: 'FETCH_SUCCESS', payload: data });
    } catch (err: any) {
      dispatch({ type: 'FETCH_ERROR', payload: err.message || 'Unknown error' });
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = getFilteredAndSorted(
    state.products,
    state.searchTerm,
    state.sortOption
  );

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (state.currentPage - 1) * ITEMS_PER_PAGE,
    state.currentPage * ITEMS_PER_PAGE
  );

  const setSearch = useCallback((term: string) => dispatch({ type: 'SET_SEARCH', payload: term }), []);
  const setSort = useCallback((option: SortOption) => dispatch({ type: 'SET_SORT', payload: option }), []);
  const setPage = useCallback((page: number) => dispatch({ type: 'SET_PAGE', payload: page }), []);
  const retry = useCallback(() => fetchProducts(), [fetchProducts]);

  const contextValue = useMemo(() => ({
    ...state,
    filteredProducts: paginatedProducts,
    totalFiltered: filteredProducts.length,
    totalPages,
    setSearch,
    setSort,
    setPage,
    retry,
  }), [state, paginatedProducts, filteredProducts.length, totalPages, setSearch, setSort, setPage, retry]);

  return (
    <ProductContext.Provider value={contextValue}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts(): ProductContextType {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}
