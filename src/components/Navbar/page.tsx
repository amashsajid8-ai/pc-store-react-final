import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    setIsDark(saved === 'dark');
  }, []);

  function toggleDarkMode() {
    const next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    setIsDark(!isDark);
  }

  function toggleMenu() {
    setMenuOpen(prev => !prev);
  }

  const activeClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'nav-active' : undefined;

  return (
    <nav>
      <Link to="/">⚡ CoreMart</Link>

      <ul id="nav-menu" className={menuOpen ? 'open' : undefined}>
        <li><NavLink to="/" end className={activeClass}>Home</NavLink></li>

        <li className="dropdown">
          <NavLink to="/products" className={activeClass}>Products ▾</NavLink>
          <ul className="dropdown-menu">
            <li><Link to="/products?cat=cpu">CPUs</Link></li>
            <li><Link to="/products?cat=gpu">GPUs</Link></li>
            <li><Link to="/products?cat=ram">RAM</Link></li>
            <li><Link to="/products?cat=storage">Storage</Link></li>
            <li><Link to="/products?cat=motherboard">Motherboards</Link></li>
            <li><Link to="/products?cat=psu">Power Supplies</Link></li>
          </ul>
        </li>

        <li><NavLink to="/services" className={activeClass}>Services</NavLink></li>
        <li><NavLink to="/contact" className={activeClass}>Contact</NavLink></li>
        <li><NavLink to="/dashboard" className={activeClass}>Dashboard</NavLink></li>
      </ul>

      <div>
        <Link to="/cart">🛒 <span id="cart-badge"></span></Link>

        <button id="theme-btn" className="border-button sm-button" onClick={toggleDarkMode}>
          {isDark ? '☀️ Light' : '🌙 Dark'}
        </button>

        <Link to="/login"><button className="sm-button">Login</button></Link>

        <button className="menu-toggle" onClick={toggleMenu}>☰</button>
      </div>
    </nav>
  );
}

export default Navbar;
