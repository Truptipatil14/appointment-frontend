import { createContext, useContext, useEffect, useState } from "react";
import { loginUser, registerUser } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("slotly_user");
    const storedToken = localStorage.getItem("slotly_token");
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setReady(true);
  }, []);

  const persist = (data) => {
    localStorage.setItem("slotly_token", data.token);
    localStorage.setItem("slotly_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const login = async (email, password) => {
    const { data } = await loginUser({ email, password });
    persist(data);
    return data.user;
  };

  const register = async (name, email, password, role) => {
    const { data } = await registerUser({ name, email, password, role });
    persist(data);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("slotly_token");
    localStorage.removeItem("slotly_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, ready, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
