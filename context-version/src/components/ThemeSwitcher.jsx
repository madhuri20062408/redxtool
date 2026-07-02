import React, { useContext } from 'react';
import { UIContext } from '../UIContext';

const ThemeSwitcher = () => {
  const { ui, toggleTheme } = useContext(UIContext);
  return (
    <button 
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      title="Toggle Theme"
    >
      {ui.theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
};
export default ThemeSwitcher;