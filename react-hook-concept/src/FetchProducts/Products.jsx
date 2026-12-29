import React, { useState, useEffect, useCallback, useMemo } from 'react';

// Custom hook for API calls
const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('https://dummyjson.com/products');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setProducts(data.products || []);
      } catch (error) {
        console.error('Error fetching products:', error);
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []); // Empty dependency array - runs once on mount

  return { products, setProducts, loading, error };
};

// Main component with proper naming convention
const Products = () => {
  const { products, setProducts, loading, error } = useProducts();
  const [removedProducts, setRemovedProducts] = useState([]);
  const [selectedId, setSelectedId] = useState('');

  // Memoized handler to prevent unnecessary re-renders
  const handleDropdownChange = useCallback((event) => {
    const selectedValue = event.target.value;
    
    // Reset selection if empty value
    if (!selectedValue) {
      setSelectedId('');
      return;
    }

    const productId = parseInt(selectedValue, 10);
    if (isNaN(productId)) return;

    setSelectedId(productId);

    // Find the selected product
    const selectedProduct = products.find(product => product.id === productId);
    if (!selectedProduct) return;

    // Add to removed products list (prevent duplicates)
    setRemovedProducts(prevRemoved => {
      const isAlreadyRemoved = prevRemoved.some(product => product.id === productId);
      return isAlreadyRemoved ? prevRemoved : [...prevRemoved, selectedProduct];
    });

    // Remove from available products
    setProducts(prevProducts => prevProducts.filter(product => product.id !== productId));
  }, [products, setProducts]);

  // Memoized available options to prevent unnecessary recalculations
  const availableOptions = useMemo(() => {
    return products.map(product => (
      <option key={`available-${product.id}`} value={product.id}>
        {product.title}
      </option>
    ));
  }, [products]);

  // Memoized ghost option for the last selected item
  const ghostOption = useMemo(() => {
    const lastSelectedProduct = removedProducts.find(product => product.id === selectedId);
    return lastSelectedProduct ? (
      <option key={`ghost-${lastSelectedProduct.id}`} value={lastSelectedProduct.id}>
        {lastSelectedProduct.title} (Removed)
      </option>
    ) : null;
  }, [removedProducts, selectedId]);

  // Loading state
  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading products...</div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>{error}</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Product Selector</h1>
      
      <div style={styles.selectorContainer}>
        <label htmlFor="product-selector" style={styles.label}>
          Select a product to remove:
        </label>
        <select
          id="product-selector"
          value={selectedId}
          onChange={handleDropdownChange}
          style={styles.select}
          aria-describedby="selector-description"
        >
          <option value="" disabled>
            Choose a product...
          </option>
          {ghostOption}
          {availableOptions.length > 0 ? (
            availableOptions
          ) : (
            <option disabled>No products available</option>
          )}
        </select>
        <p id="selector-description" style={styles.description}>
          Selected products will be moved to the removed list below.
        </p>
      </div>

      <div style={styles.removedSection}>
        <h2 style={styles.subtitle}>Removed Products ({removedProducts.length})</h2>
        {removedProducts.length > 0 ? (
          <div style={styles.productGrid}>
            {removedProducts.map(product => (
              <div key={`removed-${product.id}`} style={styles.productCard}>
                <h3 style={styles.productTitle}>{product.title}</h3>
                <p style={styles.productPrice}>${product.price}</p>
                <p style={styles.productCategory}>{product.category}</p>
              </div>
            ))}
          </div>
        ) : (
          <p style={styles.emptyState}>No products have been removed yet.</p>
        )}
      </div>

      <div style={styles.stats}>
        <p>Available: {products.length} | Removed: {removedProducts.length}</p>
      </div>
    </div>
  );
};

// Centralized styles object for better maintainability
const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    color: '#d32f2f',
    fontSize: '2rem',
    marginBottom: '20px',
    textAlign: 'center',
  },
  subtitle: {
    color: '#333',
    fontSize: '1.5rem',
    marginBottom: '15px',
  },
  selectorContainer: {
    marginBottom: '30px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: 'bold',
    color: '#333',
  },
  select: {
    width: '100%',
    padding: '10px',
    fontSize: '16px',
    border: '2px solid #ddd',
    borderRadius: '4px',
    marginBottom: '8px',
    cursor: 'pointer',
  },
  description: {
    fontSize: '14px',
    color: '#666',
    margin: '0',
  },
  removedSection: {
    marginTop: '30px',
  },
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '15px',
  },
  productCard: {
    padding: '15px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9',
  },
  productTitle: {
    margin: '0 0 8px 0',
    fontSize: '16px',
    color: '#333',
  },
  productPrice: {
    margin: '4px 0',
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  productCategory: {
    margin: '4px 0',
    fontSize: '14px',
    color: '#666',
    textTransform: 'capitalize',
  },
  emptyState: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
    padding: '20px',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px',
    color: '#666',
  },
  error: {
    textAlign: 'center',
    padding: '20px',
    color: '#d32f2f',
    backgroundColor: '#ffebee',
    border: '1px solid #ffcdd2',
    borderRadius: '4px',
  },
  stats: {
    marginTop: '20px',
    textAlign: 'center',
    color: '#666',
    fontSize: '14px',
  },
};

export default Products;