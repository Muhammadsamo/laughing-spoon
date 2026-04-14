import { useProducts } from '../context/ProductContext';
import './SortDropdown.css';

import { SortOption } from '../types';

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'name-asc', label: 'Name: A → Z' },
  { value: 'name-desc', label: 'Name: Z → A' },
  { value: 'rating', label: 'Top Rated' },
];

export default function SortDropdown() {
  const { sortOption, setSort } = useProducts();

  return (
    <div className="sort-dropdown" id="sort-dropdown">
      <div className="sort-dropdown__icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="14" y2="12" />
          <line x1="4" y1="18" x2="8" y2="18" />
        </svg>
      </div>
      <select
        id="sort-select"
        className="sort-dropdown__select"
        value={sortOption}
        onChange={(e) => setSort(e.target.value as SortOption)}
        aria-label="Sort products"
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
