import { createContext, useMemo, useState } from "react";
import { getProfile, login as loginRequest } from "../services/taskService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const isAuthenticated = Boolean(localStorage.getItem("access"));
  const login = async (credentials) => {
    const { data } = await loginRequest(credentials);
    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
  };
  const logout = () => {
    localStorage.clear();
    setProfile(null);
  };
  const loadProfile = async () => {
    const { data } = await getProfile();
    setProfile(data);
    return data;
  };
  const value = useMemo(
    () => ({ isAuthenticated, profile, login, logout, loadProfile }),
    [isAuthenticated, profile],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
