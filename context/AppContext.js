import { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const login = (name) => {
    setIsLoggedIn(true);
    setUserName(name);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserName('');
  };

  return (
    <AppContext.Provider value={{
      theme,
      isLoggedIn,
      userName,
      selectedCategory,
      setSelectedCategory,
      toggleTheme,
      login,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};
