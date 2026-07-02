import React from 'react';

const CartSummary = ({ items }) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="space-y-2 text-sm">
      <div className="flex justify-between">
        <span className="text-gray-600">Subtotal</span>
        <span className="font-medium">{'$'}{subtotal.toFixed(2)}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600">Tax (8%)</span>
        <span className="font-medium">{'$'}{tax.toFixed(2)}</span>
      </div>
      <div className="flex justify-between pt-2 border-t font-bold text-lg">
        <span>Total</span>
        <span>{'$'}{total.toFixed(2)}</span>
      </div>
    </div>
  );
};
export default CartSummary;