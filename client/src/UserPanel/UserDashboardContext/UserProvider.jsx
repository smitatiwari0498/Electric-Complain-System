// ================= UserProvider.jsx =================
import { createContext, useContext, useEffect, useState } from "react";

/* Context */
const UserContext = createContext(null);

/* Provider */
export const UserProvider = ({ children }) => {
  // hydrate user from localStorage on initial load
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  // auto sync user → localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  // login / create user
  const loginUser = (userData) => {
    setUser(userData);
  };

  // update profile
  const updateUser = (updatedData) => {
    setUser((prev) => ({ ...prev, ...updatedData }));
  };

  // logout
  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        loginUser,
        updateUser,
        logoutUser,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

/* Hook */
export const useUser = () => useContext(UserContext);