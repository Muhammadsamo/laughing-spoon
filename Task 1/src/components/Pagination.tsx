import { useProducts } from '../context/ProductContext';
import './Pagination.css';

export default function Pagination() {
  const { currentPage, totalPages, setPage, totalFiltered } = useProducts();

  if (totalPages <= 1) return null;

  const getPageNumbers = (): (number | '...')[] => {
    const pages: (number | '...')[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);

      if (currentPage <= 2) {
        end = 4;
      }
      if (currentPage >= totalPages - 1) {
        start = totalPages - 3;
      }

      if (start > 2) pages.push('...');
      for (let i = start; i <= end; i++) pages.push(i);
      if (end < totalPages - 1) pages.push('...');
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <nav className="pagination" id="pagination" aria-label="Product pagination">
      <span className="pagination__info">
        Showing page {currentPage} of {totalPages} ({totalFiltered} items)
      </span>
      <div className="pagination__controls">
        <button
          className="pagination__btn pagination__btn--nav"
          onClick={() => setPage(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
          id="pagination-prev"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {getPageNumbers().map((page, i) =>
          page === '...' ? (
            <span key={`dots-${i}`} className="pagination__dots">
              •••
            </span>
          ) : (
            <button
              key={page}
              className={`pagination__btn ${currentPage === page ? 'pagination__btn--active' : ''}`}
              onClick={() => setPage(page)}
              aria-label={`Go to page ${page}`}
              aria-current={currentPage === page ? 'page' : undefined}
            >
              {page}
            </button>
          )
        )}

        <button
          className="pagination__btn pagination__btn--nav"
          onClick={() => setPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          id="pagination-next"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
