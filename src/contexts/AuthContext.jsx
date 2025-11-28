import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  // Load user from localStorage on page refresh
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const isLoggedIn = Boolean(user);
  const isAdmin = user?.role === "ADMIN"; // 👈 Admin detection added

  // Sync user with localStorage
  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);


  // ========== FORMAT BACKEND RESPONSE ==========
  const formatUserData = (data, extra = {}) => {
    return {
      id: data.id || data.userId || extra.id || null,
      name: data.name || data.username || extra.name || "User",
      email: data.email || extra.email || "unknown",
      token: data.token || extra.token || null,
      role: data.role || extra.role || "USER"   // 👈 Added role support
    };
  };


  // ========== REGISTER ==========
  const register = async (name, email, password, mobileNo) => {
    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, mobileNo }),
      });

      if (!response.ok) return false;

      const data = await response.json();

      const formattedUser = formatUserData(data, { name, email, role: "USER" });

      setUser(formattedUser);
      return true;
    } catch (err) {
      console.error("Register Error:", err);
      return false;
    }
  };


  // ========== USER LOGIN ==========
  const login = async (email, password) => {
    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) return false;

      const data = await response.json();

      const formattedUser = formatUserData(data, { email, role: "USER" });

      setUser(formattedUser);
      return true;
    } catch (err) {
      console.error("Login Error:", err);
      return false;
    }
  };


  // ========== ADMIN LOGIN ==========
  const adminLogin = async (email, password) => {
  try {
    const response = await fetch("http://localhost:8080/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!data.success) {
      return false;
    }

    const adminUser = {
      id: data.id,
      name: data.name,
      email: data.email,
      role: "ADMIN",
    };

    setUser(adminUser);
    return true;

  } catch (err) {
    console.error("Admin login error:", err);
    return false;
  }
};




  // ========== LOGOUT ==========
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };


  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        isAdmin,      // 👈 Added
        login,
        adminLogin,   // 👈 Added
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
