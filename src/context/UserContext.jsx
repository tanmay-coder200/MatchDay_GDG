import { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('matchdayUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        // Validate parsed user data structure
        if (parsedUser && typeof parsedUser === 'object') {
          setUser(parsedUser);
          setIsLoggedIn(true);
        } else {
          // Invalid data, clear it
          localStorage.removeItem('matchdayUser');
        }
      } catch (error) {
        // Corrupted data, clear it
        if (import.meta.env.DEV) {
          console.error('Error parsing user data from localStorage:', error);
        }
        localStorage.removeItem('matchdayUser');
      }
    }
  }, []);

  const loginUser = (userData) => {
    // Validate user data before storing
    if (!userData || typeof userData !== 'object') {
      if (import.meta.env.DEV) {
        console.error('Invalid user data provided');
      }
      return;
    }
    setUser(userData);
    setIsLoggedIn(true);
    try {
      localStorage.setItem('matchdayUser', JSON.stringify(userData));
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('Error saving user data to localStorage:', error);
      }
    }
  };

  const logoutUser = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('matchdayUser');
  };

  const updateUser = (updatedData) => {
    if (!updatedData || typeof updatedData !== 'object') {
      if (import.meta.env.DEV) {
        console.error('Invalid update data provided');
      }
      return;
    }
    const updated = { ...user, ...updatedData };
    setUser(updated);
    try {
      localStorage.setItem('matchdayUser', JSON.stringify(updated));
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('Error updating user data in localStorage:', error);
      }
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        isLoggedIn,
        loginUser,
        logoutUser,
        updateUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
