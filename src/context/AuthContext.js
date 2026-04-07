import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  

  const login = async (email, password) => {
    const res = await API.post("/auth/login", { email, password });
    await AsyncStorage.setItem("token", res.data.token);
    setUser(res.data.user);
  };

  const signup = async (data) => {
    await API.post("/auth/signup", data);
  };

  const logout = async () => {
    await AsyncStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};