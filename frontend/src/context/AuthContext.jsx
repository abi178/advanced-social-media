import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  connectSocket,
  disconnectSocket,
  getSocket,
} from "../socket";

import {
  login as loginService,
  register as registerService,
  getCurrentUser,
  logout as logoutService,
} from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

 
  // Check if user is already logged in
 
  useEffect(() => {
    const initializeUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const data = await getCurrentUser();

        setUser(data.user);

        connectSocket(data.user._id);
      } catch (error) {
        localStorage.removeItem("token");
        setUser(null);
      }

      setLoading(false);
    };

    initializeUser();
  }, []);

  
  // Listen for Notifications
 
  useEffect(() => {
    if (!user) return;

    const socket = getSocket();

    if (!socket) return;

    const handleNotification = (notification) => {
      toast(notification.message, {
        icon: "🔔",
      });
    };

    socket.on("notification", handleNotification);

    return () => {
      socket.off("notification", handleNotification);
    };
  }, [user]);

  
  // Login
 
  const login = async (credentials) => {
    const data = await loginService(credentials);

    const userData = await getCurrentUser();

    setUser(userData.user);

    connectSocket(userData.user._id);

    return data;
  };

  
  // Register

  const register = async (userData) => {
    return await registerService(userData);
  };

 
  // Logout
  
  const logout = () => {
    disconnectSocket();
    logoutService();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);