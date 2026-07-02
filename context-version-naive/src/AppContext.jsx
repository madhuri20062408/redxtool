import React, { createContext, useReducer } from 'react';

const initialState = {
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
  }
};

function appReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_CART':
      return { ...state, cart: { ...state.cart, isOpen: !state.cart.isOpen } };
    case 'ADD_TO_CART': {
      const existing = state.cart.items.find(i => i.productId === action.payload.id);
      let newItems;
      if (existing) {
        newItems = state.cart.items.map(i => i.productId === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i);
      } else {
        newItems = [...state.cart.items, { productId: action.payload.id, name: action.payload.name, quantity: 1, price: action.payload.price }];
      }
      return { ...state, cart: { ...state.cart, items: newItems } };
    }
    case 'UPDATE_QUANTITY': {
      let newItems = state.cart.items.map(i => i.productId === action.payload.id ? { ...i, quantity: action.payload.quantity } : i);
      newItems = newItems.filter(i => i.quantity > 0);
      return { ...state, cart: { ...state.cart, items: newItems } };
    }
    case 'REMOVE_ITEM':
      return { ...state, cart: { ...state.cart, items: state.cart.items.filter(i => i.productId !== action.payload) } };
    case 'TOGGLE_THEME':
      return { ...state, ui: { ...state.ui, theme: state.ui.theme === 'light' ? 'dark' : 'light' } };
    default:
      return state;
  }
}

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
