import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div>
          <h1>⚡ CoreMart</h1>
          <p>Your trusted source for premium computer components since 2018.</p>
        </div>
        <div>
          <h2>Shop</h2>
          <Link to="/products?cat=cpu">CPUs</Link>
          <Link to="/products?cat=gpu">GPUs</Link>
          <Link to="/products?cat=ram">RAM</Link>
          <Link to="/products?cat=storage">Storage</Link>
        </div>
        <div>
          <h2>Company</h2>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h2>Account</h2>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </div>
      <p>© 2026 CoreMart. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
