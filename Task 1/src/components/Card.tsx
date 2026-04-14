import { useState, CSSProperties } from 'react';
import { Product } from '../types';
import './Card.css';

export default function Card({ product, index }: { product: Product; index: number }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const renderStars = (rating: number) => {
    const stars = [];
    const full = Math.floor(rating);
    const hasHalf = rating - full >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < full) {
        stars.push(
          <svg key={i} className="star star--filled" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        );
      } else if (i === full && hasHalf) {
        stars.push(
          <svg key={i} className="star star--half" width="14" height="14" viewBox="0 0 24 24">
            <defs>
              <linearGradient id={`half-${product.id}`}>
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              fill={`url(#half-${product.id})`} stroke="currentColor" strokeWidth="1" />
          </svg>
        );
      } else {
        stars.push(
          <svg key={i} className="star star--empty" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        );
      }
    }
    return stars;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "men's clothing": '#60a5fa',
      "women's clothing": '#f472b6',
      electronics: '#34d399',
      jewelery: '#fbbf24',
    };
    return colors[category] || '#a78bfa';
  };

  return (
    <article
      className="card"
      id={`product-card-${product.id}`}
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      {/* Image */}
      <div className="card__image-wrapper">
        {!imgLoaded && !imgError && (
          <div className="card__image-skeleton">
            <div className="skeleton-shimmer"></div>
          </div>
        )}
        {imgError ? (
          <div className="card__image-fallback">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.title}
            className={`card__image ${imgLoaded ? 'card__image--loaded' : ''}`}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
          />
        )}
        <span
          className="card__category"
          style={{ '--cat-color': getCategoryColor(product.category) } as CSSProperties}
        >
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="card__content">
        <h3 className="card__title" title={product.title}>
          {product.title}
        </h3>

        <div className="card__rating">
          <div className="card__stars">{renderStars(product.rating.rate)}</div>
          <span className="card__rating-text">
            {product.rating.rate}
            <span className="card__rating-count">({product.rating.count})</span>
          </span>
        </div>

        <div className="card__footer">
          <div className="card__price">
            <span className="card__price-currency">$</span>
            <span className="card__price-value">{product.price.toFixed(2)}</span>
          </div>
          <button className="card__btn" id={`add-cart-btn-${product.id}`} aria-label={`Add ${product.title} to cart`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
