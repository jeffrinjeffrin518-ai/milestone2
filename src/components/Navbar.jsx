import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { itemCount } = useCart();
  return (
    <header className="site-header">
      <div className="nav-inner container">
        <Link to="/" className="brand" aria-label="Shoply home">
          <span className="brand-mark">s.</span> shoply
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>Shop</NavLink>
          <NavLink to="/cart" className="cart-nav">
            Cart <span className="cart-badge">{itemCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}