import React, { createContext, useState } from 'react';

const initialState = {
  name: 'Madhuri Challapalli',
  isLoggedIn: true,
};

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(initialState);
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};
