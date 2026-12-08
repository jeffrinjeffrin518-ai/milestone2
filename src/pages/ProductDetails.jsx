import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Loading from '../components/Loading';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    async function loadProduct() {
      try {
        setLoading(true);
        setError('');
        const response = await fetch(`https://fakestoreapi.com/products/${id}`, { signal: controller.signal });
        if (!response.ok) throw new Error('Product not found.');
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadProduct();
    return () => controller.abort();
  }, [id]);

  if (loading) return <div className="container page-section"><Loading /></div>;
  if (error || !product) return (
    <div className="container page-section state-message">
      <h2>Product unavailable</h2><p>{error || 'We could not find this product.'}</p>
      <Link className="text-link" to="/">Back to shop</Link>
    </div>
  );

  return (
    <section className="container page-section">
      <Link to="/" className="back-link">← Back to shop</Link>
      <div className="details-layout">
        <div className="details-image"><img src={product.image} alt={product.title} /></div>
        <div className="details-copy">
          <span className="eyebrow dark-eyebrow">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="details-rating">★ {product.rating?.rate ?? '—'} <span>({product.rating?.count ?? 0} reviews)</span></div>
          <p className="details-description">{product.description}</p>
          <div className="details-price">${product.price.toFixed(2)}</div>
          <button className="button button-dark details-add" onClick={() => addToCart(product)}>Add to cart <span>＋</span></button>
          <p className="shipping-note">✦ Easy browsing · Secure demo checkout experience</p>
        </div>
      </div>
    </section>
  );
}