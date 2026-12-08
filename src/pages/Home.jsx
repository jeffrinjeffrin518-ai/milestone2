import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { useProducts } from '../hooks/useProducts';

export default function Home() {
  const { products, categories, loading, error } = useProducts();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('featured');

  const visibleProducts = useMemo(() => {
    let result = products.filter(product =>
      product.title.toLowerCase().includes(search.trim().toLowerCase())
    );
    if (category !== 'all') result = result.filter(product => product.category === category);
    if (sort === 'low-high') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'high-low') result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, search, category, sort]);

  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow">THE EVERYDAY EDIT</span>
            <h1>Find your next<br /><em>favourite thing.</em></h1>
            <p>Thoughtful picks for everyday life. Explore the collection and find something you love.</p>
            <a href="#products" className="button button-light">Explore products <span>↘</span></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-circle" />
            <div className="hero-card hero-card-one"><span>NEW FINDS</span><b>Little things.<br />Big joy.</b></div>
            <div className="hero-card hero-card-two">✳</div>
            <div className="hero-spark">✦</div>
          </div>
          <div className="hero-index">01 / 04</div>
        </div>
      </section>

      <section className="container shop-section" id="products">
        <div className="section-heading">
          <div>
            <span className="eyebrow dark-eyebrow">CURATED FOR YOU</span>
            <h2>Shop the collection<span>.</span></h2>
          </div>
          {!loading && !error && <p>{visibleProducts.length} products</p>}
        </div>

        <div className="filter-bar">
          <label className="search-box">
            <span>⌕</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." />
          </label>
          <select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map(item => <option key={item} value={item}>{item}</option>)}
          </select>
          <select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low-high">Price: low to high</option>
            <option value="high-low">Price: high to low</option>
          </select>
        </div>

        {loading && <Loading />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && visibleProducts.length === 0 && (
          <div className="state-message"><h2>No products found</h2><p>Try another search or category.</p></div>
        )}
        {!loading && !error && visibleProducts.length > 0 && (
          <div className="product-grid">
            {visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </section>
    </>
  );
}