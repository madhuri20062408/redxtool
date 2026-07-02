import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    isOpen: false,
  },
  reducers: {
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
    addToCart: (state, action) => {
      const existing = state.items.find(i => i.productId === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ 
          productId: action.payload.id, 
          name: action.payload.name, 
          quantity: 1, 
          price: action.payload.price 
        });
      }
    },
    updateQuantity: (state, action) => {
      const item = state.items.find(i => i.productId === action.payload.id);
      if (item) {
        item.quantity = action.payload.quantity;
      }
      state.items = state.items.filter(i => i.quantity > 0);
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(i => i.productId !== action.payload);
    },
  },
});

export const { toggleCart, addToCart, updateQuantity, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
