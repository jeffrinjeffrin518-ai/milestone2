import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="container page-section not-found">
      <span className="not-found-number">404</span>
      <h1>Looks like you're off the map.</h1>
      <p>The page you're looking for doesn't exist or may have moved.</p>
      <Link to="/" className="button button-dark">Back to the shop</Link>
    </section>
  );
}