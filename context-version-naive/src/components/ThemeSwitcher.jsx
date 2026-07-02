import React, { useContext } from 'react';
import { AppContext } from '../AppContext';

const ThemeSwitcher = () => {
  const { state, dispatch } = useContext(AppContext);
  return (
    <button 
      onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      title="Toggle Theme"
    >
      {state.ui.theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
};
export default ThemeSwitcher;