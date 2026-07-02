import React, { createContext, useState } from 'react';

const initialState = {
  theme: 'light',
  notification: null,
};

export const UIContext = createContext();

export const UIProvider = ({ children }) => {
  const [ui, setUI] = useState(initialState);
  
  const toggleTheme = () => {
    setUI(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };
  
  return (
    <UIContext.Provider value={{ ui, toggleTheme }}>
      {children}
    </UIContext.Provider>
  );
};
