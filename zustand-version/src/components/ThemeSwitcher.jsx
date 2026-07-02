import React from 'react';
import { useAppStore } from '../store/useAppStore';

const ThemeSwitcher = () => {
  const theme = useAppStore(state => state.ui.theme);
  const toggleTheme = useAppStore(state => state.toggleTheme);
  return (
    <button 
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      title="Toggle Theme"
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
};
export default ThemeSwitcher;