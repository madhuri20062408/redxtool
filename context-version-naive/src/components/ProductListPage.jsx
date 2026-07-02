import React, { useRef, useContext } from 'react';
import ProductCard from './ProductCard';
import { AppContext } from '../AppContext';

const MOCK_PRODUCTS = [
  { id: '1', name: 'Premium Wireless Headphones', price: 299, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' },
  { id: '2', name: 'Mechanical Keyboard', price: 149, image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80' },
  { id: '3', name: 'Ergonomic Mouse', price: 79, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80' },
  { id: '4', name: '4K Monitor', price: 499, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80' },
];

const ProductListPage = () => {
  const renderCount = useRef(0);
  renderCount.current += 1;
  const { state } = useContext(AppContext); // to trigger re-render on context change

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Products</h2>
        <small data-testid="render-count" className="text-xs text-gray-500 font-mono">
          ProductList: {renderCount.current}
        </small>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_PRODUCTS.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
export default ProductListPage;