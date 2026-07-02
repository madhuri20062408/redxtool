import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../store/uiSlice';

const ThemeSwitcher = () => {
  const theme = useSelector(state => state.ui.theme);
  const dispatch = useDispatch();
  return (
    <button 
      onClick={() => dispatch(toggleTheme())}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      title="Toggle Theme"
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
};
export default ThemeSwitcher;