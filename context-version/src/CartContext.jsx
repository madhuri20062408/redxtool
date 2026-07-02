import React, { createContext, useReducer } from 'react';

const initialState = {
  items: [],
  isOpen: false,
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };
    case 'ADD_TO_CART': {
      const existing = state.items.find(i => i.productId === action.payload.id);
      let newItems;
      if (existing) {
        newItems = state.items.map(i => i.productId === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i);
      } else {
        newItems = [...state.items, { productId: action.payload.id, name: action.payload.name, quantity: 1, price: action.payload.price }];
      }
      return { ...state, items: newItems };
    }
    case 'UPDATE_QUANTITY': {
      let newItems = state.items.map(i => i.productId === action.payload.id ? { ...i, quantity: action.payload.quantity } : i);
      newItems = newItems.filter(i => i.quantity > 0);
      return { ...state, items: newItems };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.productId !== action.payload) };
    default:
      return state;
  }
}

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  return (
    <CartContext.Provider value={{ cart: state, dispatchCart: dispatch }}>
      {children}
    </CartContext.Provider>
  );
};
