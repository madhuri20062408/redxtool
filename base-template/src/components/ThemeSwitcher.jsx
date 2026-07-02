import React from 'react';

const ThemeSwitcher = ({ theme = 'light', onToggle }) => {
  return (
    <button 
      onClick={onToggle}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      title="Toggle Theme"
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
};
export default ThemeSwitcher;\n