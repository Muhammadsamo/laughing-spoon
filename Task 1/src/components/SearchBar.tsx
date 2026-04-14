import { useState, useEffect } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { useProducts } from '../context/ProductContext';
import './SearchBar.css';

export default function SearchBar() {
  const { setSearch, searchTerm } = useProducts();
  const [inputValue, setInputValue] = useState(searchTerm);
  const debouncedValue = useDebounce(inputValue, 350);

  useEffect(() => {
    setSearch(debouncedValue);
  }, [debouncedValue, setSearch]);

  const handleClear = () => {
    setInputValue('');
  };

  return (
    <div className="search-bar" id="search-bar">
      <div className="search-bar__icon">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </div>
      <input
        id="search-input"
        type="text"
        className="search-bar__input"
        placeholder="Search products by name or category..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        aria-label="Search products"
      />
      {inputValue && (
        <button
          className="search-bar__clear"
          onClick={handleClear}
          aria-label="Clear search"
          id="search-clear-btn"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
}
