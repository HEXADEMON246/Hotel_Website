import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header__inner container">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          <span className="header__logo-text">LUXURY</span>
          <span className="header__logo-sub">HOTELS</span>
        </Link>

        <button
          className={`header__burger ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`header__nav ${menuOpen ? 'is-open' : ''}`}>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/facilities" className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMenu}>
            Facilities
          </NavLink>
          <NavLink to="/rooms" className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMenu}>
            Rooms
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')} onClick={closeMenu}>
            Contact-us
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
