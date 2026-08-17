import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ownerApi } from "../api";
import "./FarmingTools.css";

function FarmingTools() {
  const navigate = useNavigate();

  const [registeredTools, setRegisteredTools] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(
    localStorage.getItem("villageFarmerUser") || "null"
  );

  const load = async () => {
    try {
      setLoading(true);

      const data = await ownerApi.list("farming-tool");

      setRegisteredTools(data.listings || []);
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
        "Are you sure you want to delete your farming tool listing?"
      )
    ) {
      return;
    }

    try {
      await ownerApi.remove("farming-tool", id);

      await load();

      alert("Your listing has been deleted! 🗑️");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="farming-tools-page">

      {/* Hero */}
      <section className="farming-tools-hero">
        <h1>🛠️ Farming Tools</h1>

        <p>
          Find farming tools and equipment owners near you
          for your agricultural needs.
        </p>
      </section>

      {/* Main Section */}
      <section className="farming-tools-section">

        <div className="tools-header">

          <div>
            <h2>Available Farming Tools</h2>

            <p className="tools-intro">
              Connect with local equipment owners and find
              useful tools for your farming activities.
            </p>
          </div>

          <Link
            to="/farming-tool-owner-register"
            className="add-tool-owner-btn"
          >
            + Add Owner Details
          </Link>

        </div>

        {/* Loading */}
        {loading && (
          <div className="tools-message">
            <p>Loading farming tools...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && registeredTools.length === 0 && (
          <div className="tools-message">

            <div className="empty-tool-icon">
              🛠️
            </div>

            <h3>No Farming Tools Yet</h3>

            <p>
              Be the first owner to register your
              farming tool.
            </p>

            <Link
              to="/farming-tool-owner-register"
              className="add-tool-owner-btn"
            >
              + Register Your Tool
            </Link>

          </div>
        )}

        {/* MongoDB Real Listings */}
        {!loading && registeredTools.length > 0 && (
          <div className="farming-tools-container">

            {registeredTools.map((tool) => (
              <div
                className="farming-tool-card registered-tool-card"
                key={tool._id}
              >

                <div className="tool-icon">
                  🛠️
                </div>

                <h3>
                  {tool.tool}
                </h3>

                <p>
                  <strong>👨‍🌾 Owner:</strong>{" "}
                  {tool.owner || tool.name}
                </p>

                <p>
                  <strong>📍 Location:</strong>{" "}
                  {tool.location}
                </p>

                <p>
                  <strong>📞 Phone:</strong>{" "}
                  {tool.phone}
                </p>

                <p>
                  <strong>Experience:</strong>{" "}
                  {tool.experience}
                </p>

                <span
                  className={
                    tool.availability === "Available"
                      ? "tool-available"
                      : "tool-busy"
                  }
                >
                  ● {tool.availability}
                </span>

                <a
                  href={`tel:${tool.phone}`}
                  className="tool-contact-btn"
                >
                  📞 Contact Owner
                </a>

                {/* Owner Controls */}
                {user?.id === tool.ownerId && (
                  <div className="tool-owner-actions">

                    <button
                      type="button"
                      className="edit-tool-btn"
                      onClick={() =>
                        navigate(
                          `/farming-tool-owner-edit/${tool._id}`
                        )
                      }
                    >
                      ✏️ Edit My Details
                    </button>

                    <button
                      type="button"
                      className="delete-tool-btn"
                      onClick={() => del(tool._id)}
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

export default FarmingTools;