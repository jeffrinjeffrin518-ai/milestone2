import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, cartTotal, increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <section className="container page-section empty-cart">
        <div className="empty-cart-icon">♡</div>
        <span className="eyebrow dark-eyebrow">YOUR BAG</span>
        <h1>Your cart is feeling light.</h1>
        <p>Looks like you haven't added anything yet. Find something lovely to bring home.</p>
        <Link to="/" className="button button-dark">Continue shopping</Link>
      </section>
    );
  }

  return (
    <section className="container page-section">
      <div className="cart-heading">
        <div><span className="eyebrow dark-eyebrow">YOUR BAG</span><h1>Shopping cart<span>.</span></h1></div>
        <p>{cartItems.reduce((sum, item) => sum + item.quantity, 0)} items</p>
      </div>
      <div className="cart-layout">
        <div className="cart-list">
          {cartItems.map(item => (
            <article className="cart-item" key={item.id}>
              <div className="cart-item-image"><img src={item.image} alt={item.title} /></div>
              <div className="cart-item-info">
                <span className="product-category">{item.category}</span>
                <h3>{item.title}</h3>
                <strong>${item.price.toFixed(2)}</strong>
                <button className="remove-link" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
              <div className="quantity-control">
                <button aria-label={`Decrease ${item.title} quantity`} onClick={() => decreaseQuantity(item.id)}>−</button>
                <span>{item.quantity}</span>
                <button aria-label={`Increase ${item.title} quantity`} onClick={() => increaseQuantity(item.id)}>＋</button>
              </div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </div>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div className="summary-line"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
          <div className="summary-line"><span>Shipping</span><span className="free-shipping">Free</span></div>
          <div className="summary-line total-line"><strong>Total</strong><strong>${cartTotal.toFixed(2)}</strong></div>
          <button className="button button-dark checkout-button" onClick={() => window.alert('This is a demo storefront. Checkout is not connected.')}>Continue to checkout <span>→</span></button>
          <Link to="/" className="continue-link">← Continue shopping</Link>
        </aside>
      </div>
    </section>
  );
}