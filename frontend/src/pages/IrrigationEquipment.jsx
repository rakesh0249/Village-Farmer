import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ownerApi } from "../api";
import "./IrrigationEquipment.css";

function IrrigationEquipment() {
  const navigate = useNavigate();

  const [registeredOwners, setRegisteredOwners] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(
    localStorage.getItem("villageFarmerUser") || "null"
  );

  const load = async () => {
    try {
      setLoading(true);

      const data = await ownerApi.list("irrigation");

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

  const del = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this irrigation equipment listing?"
      )
    ) {
      return;
    }

    try {
      await ownerApi.remove("irrigation", id);

      await load();

      alert("Your irrigation equipment listing has been deleted! 🗑️");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="irrigation-page">

      {/* Hero */}
      <section className="irrigation-hero">
        <h1>💧 Irrigation Equipment</h1>

        <p>
          Find irrigation equipment owners near you
          for efficient farming and water management.
        </p>
      </section>

      {/* Main Section */}
      <section className="irrigation-section">

        <div className="irrigation-header">

          <div>
            <h2>Available Irrigation Equipment</h2>

            <p className="irrigation-intro">
              Connect with local equipment owners
              and find suitable irrigation solutions.
            </p>
          </div>

          <Link
            to="/irrigation-owner-register"
            className="add-irrigation-owner-btn"
          >
            + Add Owner Details
          </Link>

        </div>

        {/* Loading */}
        {loading && (
          <div className="irrigation-message">
            <p>Loading irrigation equipment...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && registeredOwners.length === 0 && (
          <div className="irrigation-message">

            <div className="empty-irrigation-icon">
              💧
            </div>

            <h3>No Irrigation Equipment Yet</h3>

            <p>
              Be the first owner to register your
              irrigation equipment.
            </p>

            <Link
              to="/irrigation-owner-register"
              className="add-irrigation-owner-btn"
            >
              + Register Equipment
            </Link>

          </div>
        )}

        {/* MongoDB Listings */}
        {!loading && registeredOwners.length > 0 && (
          <div className="irrigation-container">

            {registeredOwners.map((item) => (
              <div
                className="irrigation-card"
                key={item._id}
              >

                <div className="irrigation-icon">
                  💧
                </div>

                <h3>
                  {item.equipment}
                </h3>

                <p>
                  <strong>👨‍🌾 Owner:</strong>{" "}
                  {item.owner || item.name}
                </p>

                <p>
                  <strong>📍 Location:</strong>{" "}
                  {item.location}
                </p>

                <p>
                  <strong>📞 Phone:</strong>{" "}
                  {item.phone}
                </p>

                <p>
                  <strong>Experience:</strong>{" "}
                  {item.experience}
                </p>

                <span
                  className={
                    item.availability === "Available"
                      ? "irrigation-available"
                      : "irrigation-busy"
                  }
                >
                  ● {item.availability}
                </span>

                <a
                  href={`tel:${item.phone}`}
                  className="irrigation-contact-btn"
                >
                  📞 Contact Owner
                </a>

                {/* Owner Controls */}
                {user?.id === item.ownerId && (
                  <div className="irrigation-owner-actions">

                    <button
                      type="button"
                      className="edit-irrigation-btn"
                      onClick={() =>
                        navigate(
                          `/irrigation-owner-edit/${item._id}`
                        )
                      }
                    >
                      ✏️ Edit My Details
                    </button>

                    <button
                      type="button"
                      className="delete-irrigation-btn"
                      onClick={() => del(item._id)}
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

export default IrrigationEquipment;