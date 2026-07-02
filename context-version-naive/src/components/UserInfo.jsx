import React, { useContext } from 'react';
import { AppContext } from '../AppContext';

const UserInfo = () => {
  const { state } = useContext(AppContext);
  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full"></div>
      <span className="font-medium text-sm hidden md:inline">{state.user.name}</span>
    </div>
  );
};
export default UserInfo;