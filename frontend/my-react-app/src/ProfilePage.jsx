import { useState } from "react";
import Header from "./components/Header";
import "./Styles/ProfilePageStyles.css";

function ProfilePage() {
  const [user, setUser] = useState({
    name: "Alex Ivanov",
    email: "alex@example.com",
    role: "Project Manager",
  });

  const handleLogout = () => {
    console.log("Logout");
    // logout logic
  };

  return (
    <div>
      <Header title="Profile" isAuth={true} userName={user.name} />

      <main className="profile-wrapper">
        <div className="profile-container">
          {/* LEFT */}
          <aside className="profile-sidebar">
            <div className="profile-avatar">
              {user.name.charAt(0)}
            </div>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <span className="role">{user.role}</span>
          </aside>

          {/* RIGHT */}
          <section className="profile-content">
            {/* Personal Info */}
            <div className="profile-card">
              <h2>Personal Information</h2>

              <div className="field">
                <label>Full Name</label>
                <input type="text" value={user.name} readOnly />
              </div>

              <div className="field">
                <label>Email</label>
                <input type="email" value={user.email} readOnly />
              </div>

              <button className="primary-btn">Save Changes</button>
            </div>

            {/* Security */}
            <div className="profile-card">
              <h2>Security</h2>

              <div className="field">
                <label>Old Password</label>
                <input type="password" />
              </div>

              <div className="field">
                <label>New Password</label>
                <input type="password" />
              </div>

              <div className="field">
                <label>Confirm Password</label>
                <input type="password" />
              </div>

              <button className="primary-btn">
                Update Password
              </button>

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default ProfilePage;
