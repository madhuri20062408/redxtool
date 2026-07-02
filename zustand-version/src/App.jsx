import React, { useEffect } from 'react';
import Header from './components/Header';
import ProductListPage from './components/ProductListPage';
import CartSidebar from './components/CartSidebar';
import { useAppStore } from './store/useAppStore';

function App() {
  const theme = useAppStore(state => state.ui.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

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
