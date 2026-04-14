import './Header.css';

export default function Header({ totalProducts }: { totalProducts: number }) {
  return (
    <header className="header" id="site-header">
      <div className="header__inner">
        <div className="header__brand">
          <div>
            <h1 className="header__title">DAC</h1>
            <p className="header__subtitle">Product Dashboard</p>
          </div>
        </div>
        <div className="header__stats">
          <div className="header__stat-badge">
            <span className="header__stat-dot"></span>
            <span>{totalProducts} Products</span>
          </div>
        </div>
      </div>
    </header>
  );
}
