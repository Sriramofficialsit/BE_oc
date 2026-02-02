import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Load user from cookie on app start / refresh
useEffect(() => {
  const loadUser = async () => {
    try {
      const res = await fetch("http://72.60.219.161:5000/admin/me", {
        credentials: "include",
      });

      if (!res.ok) {
        setUser(null);
      } else {
        const data = await res.json();
        setUser(data.user);
      }
    } catch (err) {
      setUser(null);
    } finally {
      setIsLoading(false);   // ✅ ALWAYS runs
    }
  };

  loadUser();
}, []);


  // NEW: Sign in function that updates user state immediately
  const signin = async ({ email, password }) => {
    try {
      const res = await fetch("http://72.60.219.161:5000/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Login failed");
      }

      const data = await res.json();

      // Update context state right after successful login
      const userData = {
        id: data.staff.id,
        email: data.staff.email,
        role: data.staff.role,
      };

      setUser(userData);
      return userData.role; // return role so we can decide where to redirect
    } catch (err) {
      throw err;
    }
  };

  // Logout
  const logout = async () => {
    try {
      await fetch("http://72.60.219.161:5000/admin/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setUser(null);
      navigate("/log");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        logout,
        signin,           
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);