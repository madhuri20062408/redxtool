import React, { useContext, useEffect } from 'react';
import Header from './components/Header';
import ProductListPage from './components/ProductListPage';
import CartSidebar from './components/CartSidebar';
import { UIContext } from './UIContext';

function App() {
  const { ui } = useContext(UIContext);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', ui.theme);
  }, [ui.theme]);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto">
        <ProductListPage />
      </main>
      <CartSidebar />
    </div>
  );
}

export default App;
