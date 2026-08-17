import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Settings.css";

function Settings() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("villageFarmerUser")
  );

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChangePassword = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(
      localStorage.getItem("villageFarmerUser")
    );

    if (!savedUser) {
      alert("User account not found.");
      return;
    }

    if (savedUser.password !== currentPassword) {
      alert("Current password is incorrect!");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match!");
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    const updatedUser = {
      ...savedUser,
      password: newPassword,
    };

    localStorage.setItem(
      "villageFarmerUser",
      JSON.stringify(updatedUser)
    );

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    alert("Password changed successfully! 🔐");
  };

  const handleLogout = () => {
    sessionStorage.removeItem("villageFarmerLoggedIn");
    navigate("/login");
  };

  return (
    <div className="settings-page">

      <div className="settings-container">

        <div className="settings-header">
          <h1>⚙️ Settings</h1>
          <p>Manage your Village Farmer account</p>
        </div>

        {/* Account Information */}

        <div className="settings-card">

          <h2>👤 Account Information</h2>

          <div className="account-info">

            <div>
              <span>Name</span>
              <strong>
                {user?.name || "Not available"}
              </strong>
            </div>

            <div>
              <span>Phone Number</span>
              <strong>
                {user?.phone || "Not available"}
              </strong>
            </div>

          </div>

        </div>

        {/* Change Password */}

        <div className="settings-card">

          <h2>🔐 Change Password</h2>

          <form
            className="password-form"
            onSubmit={handleChangePassword}
          >

            <input
              type="password"
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) =>
                setCurrentPassword(e.target.value)
              }
              required
            />

            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) =>
                setNewPassword(e.target.value)
              }
              required
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              required
            />

            <button type="submit">
              Change Password
            </button>

          </form>

        </div>

        {/* Logout */}

        <div className="settings-card logout-card">

          <h2>🚪 Logout</h2>

          <p>
            Logout from your Village Farmer account.
          </p>

          <button
            className="logout-settings-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default Settings;