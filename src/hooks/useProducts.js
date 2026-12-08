import { useEffect, useState } from 'react';

const API_URL = 'https://fakestoreapi.com';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadStoreData() {
      try {
        setLoading(true);
        setError('');
        const [productsResponse, categoriesResponse] = await Promise.all([
          fetch(`${API_URL}/products`, { signal: controller.signal }),
          fetch(`${API_URL}/products/categories`, { signal: controller.signal })
        ]);
        if (!productsResponse.ok || !categoriesResponse.ok) {
          throw new Error('The store could not load right now. Please try again.');
        }
        const [productsData, categoriesData] = await Promise.all([
          productsResponse.json(), categoriesResponse.json()
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Something went wrong.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadStoreData();
    return () => controller.abort();
  }, []);

  return { products, categories, loading, error };
}