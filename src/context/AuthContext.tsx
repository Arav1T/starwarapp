import React, { createContext, useState, useEffect } from "react";

type AuthContextValue = {
  token: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
};

export const AuthContext = createContext<AuthContextValue>(
  {} as AuthContextValue
);

const FAKE_EMAIL = "user@test.com";
const FAKE_PASS = "123456";
const TOKEN_KEY = "sw_token";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem(TOKEN_KEY)
  );

  useEffect(() => {
    if (token) {
      const id = window.setInterval(() => {
        const refreshed = token + "-r"
        localStorage.setItem(TOKEN_KEY, refreshed);
        setToken(refreshed);
        console.log("token refreshed");
      }, 5 * 60 * 1000);
      return () => clearInterval(id);
    }
  }, [token]);

  const login = async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 500));
    if (email === FAKE_EMAIL && password === FAKE_PASS) {
      const fakeToken = "mock-jwt-token-12345";
      localStorage.setItem(TOKEN_KEY, fakeToken);
      setToken(fakeToken);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{ token, login, logout, isAuthenticated: !!token }}
    >
      {children}
    </AuthContext.Provider>
  );
};
