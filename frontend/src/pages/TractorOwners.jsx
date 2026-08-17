import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ownerApi } from "../api";
import "./TractorOwners.css";

function TractorOwners() {
  const navigate = useNavigate();

  const [registeredOwners, setRegisteredOwners] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(
    localStorage.getItem("villageFarmerUser") || "null"
  );

  const load = async () => {
    try {
      setLoading(true);

      const data = await ownerApi.list("tractor");

      setRegisteredOwners(data.listings || []);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete your tractor listing?"
      )
    ) {
      return;
    }

    try {
      await ownerApi.remove("tractor", id);

      await load();

      alert("Your tractor listing has been deleted! 🗑️");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="tractor-owners-page">

      {/* Hero */}
      <section className="tractor-owners-hero">
        <h1>🚜 Tractor Owners</h1>

        <p>
          Find tractor owners near you and get farming
          equipment for your agricultural needs.
        </p>
      </section>

      {/* Main Section */}
      <section className="tractor-owner-section">

        <div className="tractor-section-header">

          <div>
            <h2>Available Tractor Owners</h2>

            <p>
              Connect with local tractor owners
              for your farming needs.
            </p>
          </div>

          <Link
            to="/tractor-owner-register"
            className="add-owner-btn"
          >
            + Add Owner Details
          </Link>

        </div>

        {/* Loading */}
        {loading && (
          <div className="tractor-message">
            <p>Loading tractor owners...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && registeredOwners.length === 0 && (
          <div className="tractor-message">

            <div className="empty-tractor-icon">
              🚜
            </div>

            <h3>No Tractor Owners Yet</h3>

            <p>
              Be the first owner to register
              your tractor.
            </p>

            <Link
              to="/tractor-owner-register"
              className="add-owner-btn"
            >
              + Register Your Tractor
            </Link>

          </div>
        )}

        {/* MongoDB Listings */}
        {!loading && registeredOwners.length > 0 && (
          <div className="tractor-owner-container">

            {registeredOwners.map((owner) => (
              <div
                className="tractor-owner-card registered-tractor-card"
                key={owner._id}
              >

                <div className="tractor-owner-icon">
                  🚜
                </div>

                <h3>
                  {owner.name}
                </h3>

                <p>
                  <strong>Tractor:</strong>{" "}
                  {owner.tractorModel}
                </p>

                <p>
                  <strong>📋 Registration:</strong>{" "}
                  {owner.tractorNumber}
                </p>

                <p>
                  <strong>📍 Location:</strong>{" "}
                  {owner.location}
                </p>

                <p>
                  <strong>📞 Phone:</strong>{" "}
                  {owner.phone}
                </p>

                <p>
                  <strong>Experience:</strong>{" "}
                  {owner.experience}
                </p>

                <span
                  className={
                    owner.availability === "Available"
                      ? "available"
                      : "busy"
                  }
                >
                  ● {owner.availability}
                </span>

                <a
                  href={`tel:${owner.phone}`}
                  className="contact-owner-btn"
                >
                  📞 Contact Owner
                </a>

                {/* Owner Controls */}
                {user?.id === owner.ownerId && (
                  <div className="owner-action-buttons">

                    <button
                      type="button"
                      className="edit-owner-btn"
                      onClick={() =>
                        navigate(
                          `/tractor-owner-edit/${owner._id}`
                        )
                      }
                    >
                      ✏️ Edit My Details
                    </button>

                    <button
                      type="button"
                      className="delete-owner-btn"
                      onClick={() =>
                        handleDelete(owner._id)
                      }
                    >
                      🗑️ Delete My Listing
                    </button>

                  </div>
                )}

              </div>
            ))}

          </div>
        )}

      </section>

    </div>
  );
}

export default TractorOwners;