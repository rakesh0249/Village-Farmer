import "./Profile.css";

function Profile() {
  const user = JSON.parse(
    localStorage.getItem("villageFarmerUser")
  );

  return (
    <div className="profile-page">

      <div className="profile-card">

        <div className="profile-avatar-large">
          👨‍🌾
        </div>

        <h1>{user?.name || "Village Farmer"}</h1>

        <p className="profile-role">
          Farmer Account
        </p>

        <div className="profile-details">

          <div className="profile-detail">
            <span>👤</span>
            <div>
              <small>Name</small>
              <strong>{user?.name || "Not available"}</strong>
            </div>
          </div>

          <div className="profile-detail">
            <span>📱</span>
            <div>
              <small>Phone Number</small>
              <strong>{user?.phone || "Not available"}</strong>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;