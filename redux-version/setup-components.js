import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const componentsDir = path.join(__dirname, 'src', 'components');

if (!fs.existsSync(componentsDir)) {
  fs.mkdirSync(componentsDir, { recursive: true });
}

const components = {
  'Header.jsx': `
import React, { useRef } from 'react';
import UserInfo from './UserInfo';
import CartItemCount from './CartItemCount';
import ThemeSwitcher from './ThemeSwitcher';

const Header = ({ onToggleCart }) => {
  const renderCount = useRef(0);
  renderCount.current += 1;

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
        <button onClick={onToggleCart} className="relative p-2 bg-primary text-white rounded-md hover:bg-opacity-90 transition">
          Cart
          <CartItemCount />
        </button>
      </div>
    </header>
  );
};
export default Header;`,

  'ProductListPage.jsx': `
import React, { useRef } from 'react';
import ProductCard from './ProductCard';

const MOCK_PRODUCTS = [
  { id: '1', name: 'Premium Wireless Headphones', price: 299, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' },
  { id: '2', name: 'Mechanical Keyboard', price: 149, image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80' },
  { id: '3', name: 'Ergonomic Mouse', price: 79, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80' },
  { id: '4', name: '4K Monitor', price: 499, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80' },
];

const ProductListPage = ({ onAddToCart }) => {
  const renderCount = useRef(0);
  renderCount.current += 1;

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
          <ProductCard key={product.id} product={product} onAddToCart={() => onAddToCart(product)} />
        ))}
      </div>
    </div>
  );
};
export default ProductListPage;`,

  'ProductCard.jsx': `
import React, { useRef, useState } from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  const renderCount = useRef(0);
  renderCount.current += 1;
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <div className="bg-card-bg rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105 duration-300">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 truncate">{product.name}</h3>
        <p className="text-gray-600 mb-4">\${product.price.toFixed(2)}</p>
        <div className="flex justify-between items-center">
          <button 
            onClick={handleAdd}
            className={\`px-4 py-2 rounded font-medium transition-colors \${added ? 'bg-secondary text-white' : 'bg-primary text-white hover:bg-opacity-90'}\`}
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
export default ProductCard;`,

  'CartSidebar.jsx': `
import React, { useRef } from 'react';
import CartItem from './CartItem';
import CartSummary from './CartSummary';

const CartSidebar = ({ isOpen, items, onClose, onUpdateQuantity, onRemove }) => {
  const renderCount = useRef(0);
  renderCount.current += 1;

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
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl leading-none">&times;</button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <p className="text-gray-500 text-center mt-10">Your cart is empty.</p>
          ) : (
            items.map(item => (
              <CartItem 
                key={item.productId} 
                item={item} 
                onUpdateQuantity={(q) => onUpdateQuantity(item.productId, q)}
                onRemove={() => onRemove(item.productId)}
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
export default CartSidebar;`,

  'CartItem.jsx': `
import React, { useRef } from 'react';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex-1 min-w-0 pr-4">
        <h4 className="font-medium text-sm truncate">{item.name}</h4>
        <p className="text-primary text-sm font-semibold">\${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center border rounded">
          <button onClick={() => onUpdateQuantity(item.quantity - 1)} className="px-2 py-1 text-gray-600 hover:bg-gray-200">-</button>
          <span className="px-2 text-sm w-8 text-center">{item.quantity}</span>
          <button onClick={() => onUpdateQuantity(item.quantity + 1)} className="px-2 py-1 text-gray-600 hover:bg-gray-200">+</button>
        </div>
        <button onClick={onRemove} className="text-red-500 hover:text-red-700 p-1 text-xl leading-none">&times;</button>
      </div>
      <div className="ml-2 flex flex-col items-end">
        <small data-testid="render-count" className="text-xs text-gray-500 font-mono mt-1">
          Item: {renderCount.current}
        </small>
      </div>
    </div>
  );
};
export default CartItem;`,

  'CartSummary.jsx': `
import React from 'react';

const CartSummary = ({ items }) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="space-y-2 text-sm">
      <div className="flex justify-between">
        <span className="text-gray-600">Subtotal</span>
        <span className="font-medium">\${subtotal.toFixed(2)}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600">Tax (8%)</span>
        <span className="font-medium">\${tax.toFixed(2)}</span>
      </div>
      <div className="flex justify-between pt-2 border-t font-bold text-lg">
        <span>Total</span>
        <span>\${total.toFixed(2)}</span>
      </div>
    </div>
  );
};
export default CartSummary;`,

  'CartItemCount.jsx': `
import React from 'react';

const CartItemCount = ({ count = 0 }) => {
  if (count === 0) return null;
  return (
    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
      {count}
    </span>
  );
};
export default CartItemCount;`,

  'ThemeSwitcher.jsx': `
import React from 'react';

const ThemeSwitcher = ({ theme = 'light', onToggle }) => {
  return (
    <button 
      onClick={onToggle}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      title="Toggle Theme"
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
};
export default ThemeSwitcher;`,

  'UserInfo.jsx': `
import React from 'react';

const UserInfo = ({ user = { name: 'Guest', isLoggedIn: false } }) => {
  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full"></div>
      <span className="font-medium text-sm hidden md:inline">{user.name}</span>
    </div>
  );
};
export default UserInfo;`
};

for (const [filename, content] of Object.entries(components)) {
  fs.writeFileSync(path.join(componentsDir, filename), content.trim() + '\\n');
}

console.log('Components generated.');
