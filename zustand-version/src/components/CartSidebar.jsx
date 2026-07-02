import React, { useRef } from 'react';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import { useAppStore } from '../store/useAppStore';

const CartSidebar = () => {
  const renderCount = useRef(0);
  renderCount.current += 1;
  const isOpen = useAppStore(state => state.cart.isOpen);
  const items = useAppStore(state => state.cart.items);
  const toggleCart = useAppStore(state => state.toggleCart);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black bg-opacity-50 transition-opacity">
      <div className="w-96 bg-card-bg h-full shadow-xl flex flex-col transform transition-transform">
        <div className="p-4 border-b flex justify-between items-center">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold">Your Cart</h2>
            <small data-testid="render-count" className="text-xs text-gray-500 font-mono">
              Sidebar: {renderCount.current}
            </small>
          </div>
          <button onClick={toggleCart} className="text-gray-500 hover:text-gray-800 text-2xl leading-none">&times;</button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <p className="text-gray-500 text-center mt-10">Your cart is empty.</p>
          ) : (
            items.map(item => (
              <CartItem 
                key={item.productId} 
                item={item} 
              />
            ))
          )}
        </div>
        <div className="p-4 border-t bg-gray-50 dark:bg-gray-800">
          <CartSummary items={items} />
          <button className="w-full mt-4 bg-primary text-white py-3 rounded-lg font-bold hover:bg-opacity-90 transition">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};
export default CartSidebar;