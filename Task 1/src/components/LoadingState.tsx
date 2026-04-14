import './LoadingState.css';

export default function LoadingState() {
  return (
    <div className="loading-state" id="loading-state">
      <div className="loading-state__spinner">
        <div className="loading-state__ring"></div>
        <div className="loading-state__ring loading-state__ring--inner"></div>
      </div>
      <p className="loading-state__text">Loading products...</p>
      <p className="loading-state__subtext">Fetching the latest catalog for you</p>

      {/* Skeleton cards */}
      <div className="loading-state__grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div className="skeleton-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="skeleton-card__image">
              <div className="skeleton-shimmer"></div>
            </div>
            <div className="skeleton-card__content">
              <div className="skeleton-card__line skeleton-card__line--title">
                <div className="skeleton-shimmer"></div>
              </div>
              <div className="skeleton-card__line skeleton-card__line--short">
                <div className="skeleton-shimmer"></div>
              </div>
              <div className="skeleton-card__line skeleton-card__line--price">
                <div className="skeleton-shimmer"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
