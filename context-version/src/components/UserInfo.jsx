import React, { useContext } from 'react';
import { UserContext } from '../UserContext';

const UserInfo = () => {
  const { user } = useContext(UserContext);
  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full"></div>
      <span className="font-medium text-sm hidden md:inline">{user.name}</span>
    </div>
  );
};
export default UserInfo;