import { useProducts } from '../context/ProductContext';
import Header from './Header';
import SearchBar from './SearchBar';
import SortDropdown from './SortDropdown';
import Card from './Card';
import Pagination from './Pagination';
import LoadingState from './LoadingState';
import ErrorState from './ErrorState';
import EmptyState from './EmptyState';
import './ListingPage.css';

export default function ListingPage() {
  const {
    filteredProducts,
    totalFiltered,
    loading,
    error,
    searchTerm,
    products,
    retry,
  } = useProducts();

  return (
    <div className="listing-page" id="listing-page">
      <Header totalProducts={products.length} />

      <main className="listing-page__main">
        {/* Toolbar */}
        <div className="toolbar" id="toolbar">
          <SearchBar />
          <SortDropdown />
        </div>

        {/* Results info */}
        {!loading && !error && (
          <div className="toolbar__info" id="results-info">
            <p>
              {searchTerm.trim() ? (
                <>
                  Found <strong>{totalFiltered}</strong> result{totalFiltered !== 1 ? 's' : ''} for{' '}
                  <span className="toolbar__info-term">"{searchTerm}"</span>
                </>
              ) : (
                <>
                  Showing <strong>{totalFiltered}</strong> product{totalFiltered !== 1 ? 's' : ''}
                </>
              )}
            </p>
          </div>
        )}

        {/* States */}
        {loading && <LoadingState />}

        {error && <ErrorState message={error} onRetry={retry} />}

        {!loading && !error && totalFiltered === 0 && (
          <EmptyState searchTerm={searchTerm} />
        )}

        {/* Product Grid */}
        {!loading && !error && totalFiltered > 0 && (
          <>
            <div className="product-grid" id="product-grid">
              {filteredProducts.map((product, i) => (
                <Card key={product.id} product={product} index={i} />
              ))}
            </div>
            <Pagination />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="listing-footer" id="site-footer">
        All rights reserved © 2026 DAC
      </footer>
    </div>
  );
}
