import React from 'react';

const CartItemCount = ({ count = 0 }) => {
  if (count === 0) return null;
  return (
    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
      {count}
    </span>
  );
};
export default CartItemCount;\n