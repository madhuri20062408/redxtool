import React, { useRef, useState, useContext } from 'react';
import { AppContext } from '../AppContext';

const ProductCard = ({ product }) => {
  const renderCount = useRef(0);
  renderCount.current += 1;
  const [added, setAdded] = useState(false);
  const { dispatch } = useContext(AppContext);

  const handleAdd = () => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  const btnClass = added
    ? 'px-4 py-2 rounded font-medium transition-colors bg-secondary text-white'
    : 'px-4 py-2 rounded font-medium transition-colors bg-primary text-white hover:bg-opacity-90';

  return (
    <div className="bg-card-bg rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105 duration-300">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 truncate">{product.name}</h3>
        <p className="text-gray-600 mb-4">{'$'}{product.price.toFixed(2)}</p>
        <div className="flex justify-between items-center">
          <button onClick={handleAdd} className={btnClass}>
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