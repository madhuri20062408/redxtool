import React, { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const ProductCard = ({ product }) => {
  const renderCount = useRef(0);
  renderCount.current += 1;
  const [added, setAdded] = useState(false);
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <div className="bg-card-bg rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105 duration-300">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 truncate">{product.name}</h3>
        <p className="text-gray-600 mb-4">${product.price.toFixed(2)}</p>
        <div className="flex justify-between items-center">
          <button 
            onClick={handleAdd}
            className={`px-4 py-2 rounded font-medium transition-colors ${added ? 'bg-secondary text-white' : 'bg-primary text-white hover:bg-opacity-90'}`}
          >
            {added ? '✓ Added' : 'Add to Cart'}
          </button>
          <small data-testid="render-count" className="text-xs text-gray-500 font-mono">
            Card: {renderCount.current}
          </small>
        </div>
      </div>
    </div>
  );
};
export default ProductCard;