import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ownerApi } from "../api";
import "./HarvestingMachines.css";

function HarvestingMachines() {
  const navigate = useNavigate();

  const [registeredOwners, setRegisteredOwners] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(
    localStorage.getItem("villageFarmerUser") || "null"
  );

  const load = async () => {
    try {
      setLoading(true);

      const data = await ownerApi.list("harvesting");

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
        "Are you sure you want to delete this harvesting machine listing?"
      )
    ) {
      return;
    }

    try {
      await ownerApi.remove("harvesting", id);

      await load();

      alert("Your listing has been deleted! 🗑️");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="harvesting-page">

      {/* Hero */}
      <section className="harvesting-hero">
        <h1>🌾 Harvesting Machines</h1>

        <p>
          Find harvesting machine owners near you
          for your farming needs.
        </p>
      </section>

      {/* Main Section */}
      <section className="harvesting-section">

        <div className="harvesting-header">

          <div>
            <h2>Available Machine Owners</h2>

            <p>
              Connect with local harvesting machine owners
              for your farming needs.
            </p>
          </div>

          <Link
            to="/harvesting-machine-owner-register"
            className="add-harvesting-owner-btn"
          >
            + Add Owner Details
          </Link>

        </div>

        {/* Loading */}
        {loading && (
          <div className="harvesting-message">
            <p>Loading machine owners...</p>
          </div>
        )}

        {/* Empty */}
        {!loading && registeredOwners.length === 0 && (
          <div className="harvesting-message">
            <div className="empty-icon">🌾</div>

            <h3>No Harvesting Machine Owners Yet</h3>

            <p>
              Be the first owner to register your
              harvesting machine.
            </p>

            <Link
              to="/harvesting-machine-owner-register"
              className="add-harvesting-owner-btn"
            >
              + Register Your Machine
            </Link>
          </div>
        )}

        {/* Real MongoDB Listings */}
        {!loading && registeredOwners.length > 0 && (
          <div className="harvesting-container">

            {registeredOwners.map((m) => (
              <div
                className="harvesting-card"
                key={m._id}
              >

                <div className="harvesting-icon">
                  🌾
                </div>

                <h3>{m.name}</h3>

                <p>
                  <strong>Machine:</strong>{" "}
                  {m.machine}
                </p>

                <p>
                  <strong>Model:</strong>{" "}
                  {m.model}
                </p>

                <p>
                  <strong>📍 Location:</strong>{" "}
                  {m.location}
                </p>

                <p>
                  <strong>📞 Phone:</strong>{" "}
                  {m.phone}
                </p>

                <p>
                  <strong>Experience:</strong>{" "}
                  {m.experience}
                </p>

                <span
                  className={
                    m.availability === "Available"
                      ? "harvest-available"
                      : "harvest-busy"
                  }
                >
                  ● {m.availability}
                </span>

                <a
                  href={`tel:${m.phone}`}
                  className="harvest-contact-btn"
                >
                  📞 Contact Owner
                </a>

                {/* Owner Controls */}
                {user?.id === m.ownerId && (
                  <div className="harvest-owner-actions">

                    <button
                      type="button"
                      className="edit-harvest-btn"
                      onClick={() =>
                        navigate(
                          `/harvesting-machine-owner-edit/${m._id}`
                        )
                      }
                    >
                      ✏️ Edit My Details
                    </button>

                    <button
                      type="button"
                      className="delete-harvest-btn"
                      onClick={() => del(m._id)}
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

export default HarvestingMachines;