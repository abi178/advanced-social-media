import { FaUser } from "react-icons/fa";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />

      <div className="profile-page">
        <div className="profile-card">

          <div className="profile-cover"></div>

          <div className="profile-body">

            <div className="profile-avatar">
              {user?.username?.charAt(0).toUpperCase() || <FaUser />}
            </div>

            <h1 className="profile-name">
              {user?.fullName}
            </h1>

            <p className="profile-username">
              @{user?.username}
            </p>

            <p className="profile-email">
              {user?.email}
            </p>

            <div className="profile-stats">

              <div className="stat">
                <h3>0</h3>
                <p>Posts</p>
              </div>

              <div className="stat">
                <h3>0</h3>
                <p>Followers</p>
              </div>

              <div className="stat">
                <h3>0</h3>
                <p>Following</p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;