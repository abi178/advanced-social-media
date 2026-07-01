import { useState } from "react";
import { FaBell } from "react-icons/fa";
import { useNotifications } from "../context/NotificationContext";

function NotificationBell() {
  const {
    notifications,
    unreadCount,
    markAllRead,
  } = useNotifications();

  const [open, setOpen] = useState(false);

  const toggleNotifications = () => {
    const next = !open;

    setOpen(next);

    if (next) {
      markAllRead();
    }
  };

  return (
    <div className="notification-wrapper">

      <button
        className="notification-btn"
        onClick={toggleNotifications}
      >
        <FaBell />

        {unreadCount > 0 && (
          <span className="notification-count">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="notification-dropdown">

          <h4>Notifications</h4>

          {notifications.length === 0 ? (
            <p className="empty-notification">
              No notifications
            </p>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className="notification-item"
              >
                <p>{notification.message}</p>

                <small>{notification.time}</small>
              </div>
            ))
          )}

        </div>
      )}

    </div>
  );
}

export default NotificationBell;