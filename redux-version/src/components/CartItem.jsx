import React, { useRef } from 'react';
import { useDispatch } from 'react-redux';
import { updateQuantity, removeItem } from '../store/cartSlice';

const CartItem = ({ item }) => {
  const renderCount = useRef(0);
  renderCount.current += 1;
  const dispatch = useDispatch();

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex-1 min-w-0 pr-4">
        <h4 className="font-medium text-sm truncate">{item.name}</h4>
        <p className="text-primary text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center border rounded">
          <button onClick={() => dispatch(updateQuantity({ id: item.productId, quantity: item.quantity - 1 }))} className="px-2 py-1 text-gray-600 hover:bg-gray-200">-</button>
          <span className="px-2 text-sm w-8 text-center">{item.quantity}</span>
          <button onClick={() => dispatch(updateQuantity({ id: item.productId, quantity: item.quantity + 1 }))} className="px-2 py-1 text-gray-600 hover:bg-gray-200">+</button>
        </div>
        <button onClick={() => dispatch(removeItem(item.productId))} className="text-red-500 hover:text-red-700 p-1 text-xl leading-none">&times;</button>
      </div>
      <div className="ml-2 flex flex-col items-end">
        <small data-testid="render-count" className="text-xs text-gray-500 font-mono mt-1">
          Item: {renderCount.current}
        </small>
      </div>
    </div>
  );
};
export default CartItem;