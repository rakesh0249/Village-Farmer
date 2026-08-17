import "./WaterManagement.css";

function WaterManagement() {
  return (
    <div className="water-page">

      {/* Hero */}
      <section className="water-hero">
        <div>
          <h1>
            Water <span>Management</span> 💧
          </h1>

          <p>
            Learn smart and efficient ways to manage
            water resources for better farming.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="water-section">

        <h2>Smart Water Management</h2>

        <p className="water-intro">
          Proper water management helps farmers save water,
          reduce costs, and provide crops with the right
          amount of water at the right time.
        </p>

        <div className="water-cards">

          <div className="water-card">
            <div className="water-icon">💧</div>
            <h3>Drip Irrigation</h3>
            <p>
              Deliver water directly to the root area of
              plants and reduce water wastage.
            </p>
          </div>

          <div className="water-card">
            <div className="water-icon">🌧️</div>
            <h3>Rainwater Harvesting</h3>
            <p>
              Collect and store rainwater for future
              agricultural use.
            </p>
          </div>

          <div className="water-card">
            <div className="water-icon">🌱</div>
            <h3>Soil Moisture</h3>
            <p>
              Monitor soil moisture and provide water
              according to crop requirements.
            </p>
          </div>

          <div className="water-card">
            <div className="water-icon">🚿</div>
            <h3>Smart Irrigation</h3>
            <p>
              Use modern irrigation methods to improve
              water efficiency.
            </p>
          </div>

          <div className="water-card">
            <div className="water-icon">🌾</div>
            <h3>Crop Water Needs</h3>
            <p>
              Understand the water requirements of
              different crops.
            </p>
          </div>

          <div className="water-card">
            <div className="water-icon">♻️</div>
            <h3>Water Conservation</h3>
            <p>
              Reduce unnecessary water usage and protect
              valuable water resources.
            </p>
          </div>

        </div>

      </section>

      {/* Tips */}
      <section className="water-tips">

        <h2>Water Saving Tips 🌱</h2>

        <div className="water-tip-container">

          <div className="water-tip">
            ✓ Irrigate crops during cooler hours.
          </div>

          <div className="water-tip">
            ✓ Check soil moisture before irrigation.
          </div>

          <div className="water-tip">
            ✓ Maintain irrigation pipes regularly.
          </div>

          <div className="water-tip">
            ✓ Use rainwater whenever possible.
          </div>

        </div>

      </section>

    </div>
  );
}

export default WaterManagement;