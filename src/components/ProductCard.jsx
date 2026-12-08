import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const rating = product.rating?.rate ?? '—';

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-card-body">
        <p className="product-category">{product.category}</p>
        <Link to={`/product/${product.id}`} className="product-title">
          {product.title}
        </Link>
        <div className="product-meta">
          <strong>${product.price.toFixed(2)}</strong>
          <span className="rating">★ {rating}</span>
        </div>
        <button className="button button-dark add-button" onClick={() => addToCart(product)}>
          Add to cart
        </button>
      </div>
    </article>
  );
}