import { Link, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";
import NotificationBell from "./NotificationBell";

function Navbar() {
  const navigate = useNavigate();

  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        background: "#242424",
        color: "white",
      }}
    >
      <h2>SocialHub</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <Link
          to="/home"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          <FaHome /> Home
        </Link>

        <Link
          to="/profile"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          <FaUserCircle /> {user?.username}
        </Link>

        {/* Notification Bell */}
        <NotificationBell />

        <button
          onClick={handleLogout}
          style={{
            cursor: "pointer",
            padding: "8px 12px",
          }}
        >
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;