import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import Header from './components/Header';
import ProductListPage from './components/ProductListPage';
import CartSidebar from './components/CartSidebar';

function App() {
  const theme = useSelector(state => state.ui.theme);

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
