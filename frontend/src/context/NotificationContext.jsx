import { createContext, useContext, useEffect, useState } from "react";
import { getSocket } from "../socket";
import { useAuth } from "./AuthContext";

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth();

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("notifications");
    return saved ? JSON.parse(saved) : [];
  });

  const [unreadCount, setUnreadCount] = useState(() => {
    const saved = localStorage.getItem("unreadCount");
    return saved ? JSON.parse(saved) : 0;
  });

  // Save notifications
  useEffect(() => {
    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  // Save unread count
  useEffect(() => {
    localStorage.setItem(
      "unreadCount",
      JSON.stringify(unreadCount)
    );
  }, [unreadCount]);

  // Listen for socket notifications
useEffect(() => {
  if (!user) return;

  const socket = getSocket();

  if (!socket) return;

  socket.on("notification", (notification) => {
    setNotifications((prev) => [
      {
        ...notification,
        id: Date.now(),
        time: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);

    setUnreadCount((count) => count + 1);
  });

  return () => {
    socket.off("notification");
  };
}, [user]);

  const markAllRead = () => {
    setUnreadCount(0);
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAllRead,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () =>
  useContext(NotificationContext);