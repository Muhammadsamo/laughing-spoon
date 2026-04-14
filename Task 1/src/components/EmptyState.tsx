import './EmptyState.css';

export default function EmptyState({ searchTerm }: { searchTerm: string }) {
  return (
    <div className="empty-state" id="empty-state">
      <div className="empty-state__icon">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
      </div>
      <h2 className="empty-state__title">No products found</h2>
      <p className="empty-state__message">
        No results match <strong>"{searchTerm}"</strong>. Try a different search term or clear the filter.
      </p>
    </div>
  );
}
