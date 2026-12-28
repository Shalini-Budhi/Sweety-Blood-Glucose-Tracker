
import {
  createContext,
  useContext,
  useState,
} from "react";

import { loginUser } from "../api/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("sweety_user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("sweety_token");
  });

  // Login function
  async function login(userData) {
    const response = await loginUser(userData);

    // Adjust these fields if your backend uses another response format
    const authToken = response.token || response.data?.token;
    const authUser = response.user || response.data?.user;

    if (!authToken) {
      throw new Error("Login response does not contain a token.");
    }

    localStorage.setItem("sweety_token", authToken);

    if (authUser) {
      localStorage.setItem(
        "sweety_user",
        JSON.stringify(authUser)
      );
    }

    setToken(authToken);
    setUser(authUser || null);

    return response;
  }

  // Logout function
  function logout() {
    localStorage.removeItem("sweety_token");
    localStorage.removeItem("sweety_user");

    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom authentication hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
