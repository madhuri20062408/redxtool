import React, { useContext, useEffect } from 'react';
import Header from './components/Header';
import ProductListPage from './components/ProductListPage';
import CartSidebar from './components/CartSidebar';
import { AppContext } from './AppContext';

function App() {
  const { state } = useContext(AppContext);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.ui.theme);
  }, [state.ui.theme]);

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
