import { create } from 'zustand';

export const useAppStore = create((set) => ({
  cart: {
    items: [],
    isOpen: false,
  },
  user: {
    name: 'Madhuri Challapalli',
    isLoggedIn: true,
  },
  ui: {
    theme: 'light',
    notification: null,
  },
  toggleCart: () => set((state) => ({ cart: { ...state.cart, isOpen: !state.cart.isOpen } })),
  addToCart: (product) => set((state) => {
    const existing = state.cart.items.find(i => i.productId === product.id);
    let newItems;
    if (existing) {
      newItems = state.cart.items.map(i => i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i);
    } else {
      newItems = [...state.cart.items, { productId: product.id, name: product.name, quantity: 1, price: product.price }];
    }
    return { cart: { ...state.cart, items: newItems } };
  }),
  updateQuantity: (id, quantity) => set((state) => {
    let newItems = state.cart.items.map(i => i.productId === id ? { ...i, quantity } : i);
    newItems = newItems.filter(i => i.quantity > 0);
    return { cart: { ...state.cart, items: newItems } };
  }),
  removeItem: (id) => set((state) => ({ cart: { ...state.cart, items: state.cart.items.filter(i => i.productId !== id) } })),
  toggleTheme: () => set((state) => ({ ui: { ...state.ui, theme: state.ui.theme === 'light' ? 'dark' : 'light' } })),
}));
