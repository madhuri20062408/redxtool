import React, { useRef, useContext } from 'react';
import UserInfo from './UserInfo';
import CartItemCount from './CartItemCount';
import ThemeSwitcher from './ThemeSwitcher';
import { AppContext } from '../AppContext';

const Header = () => {
  const renderCount = useRef(0);
  renderCount.current += 1;
  const { state, dispatch } = useContext(AppContext);

  return (
    <header className="bg-card-bg shadow p-4 flex justify-between items-center sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-primary">Store</h1>
        <small data-testid="render-count" className="text-xs text-gray-500 font-mono">
          Header: {renderCount.current}
        </small>
      </div>
      <div className="flex items-center gap-4">
        <UserInfo />
        <ThemeSwitcher />
        <button onClick={() => dispatch({ type: 'TOGGLE_CART' })} className="relative p-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition">
          Cart
          <CartItemCount />
        </button>
      </div>
    </header>
  );
};
export default Header;