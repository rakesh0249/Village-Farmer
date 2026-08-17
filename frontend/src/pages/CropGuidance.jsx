import "./CropGuidance.css";

function CropGuidance() {
  return (
    <div className="crop-guidance-page">

      {/* Hero */}

      <section className="crop-hero">
        <div className="crop-hero-content">
          <h1>
            Crop <span>Guidance</span> 🌱
          </h1>

          <p>
            Get useful guidance about crops, soil,
            irrigation, and seasonal farming.
          </p>
        </div>
      </section>

      {/* Introduction */}

      <section className="crop-intro">

        <h2>Grow Better Crops</h2>

        <p>
          Choosing the right crop and following proper
          farming practices can help improve productivity
          and reduce farming risks.
        </p>

        <div className="crop-cards">

          <div className="crop-card">
            <div className="crop-icon">🌾</div>

            <h3>Crop Selection</h3>

            <p>
              Choose suitable crops based on soil type,
              climate, season, and available resources.
            </p>
          </div>

          <div className="crop-card">
            <div className="crop-icon">🌱</div>

            <h3>Soil Preparation</h3>

            <p>
              Prepare healthy soil with proper nutrients
              and suitable farming practices.
            </p>
          </div>

          <div className="crop-card">
            <div className="crop-icon">💧</div>

            <h3>Irrigation</h3>

            <p>
              Provide crops with the right amount of water
              at the right stage of growth.
            </p>
          </div>

          <div className="crop-card">
            <div className="crop-icon">🐛</div>

            <h3>Pest Management</h3>

            <p>
              Monitor crops regularly and use appropriate
              methods to manage pests.
            </p>
          </div>

          <div className="crop-card">
            <div className="crop-icon">☀️</div>

            <h3>Seasonal Farming</h3>

            <p>
              Select crops according to the suitable
              growing season and weather conditions.
            </p>
          </div>

          <div className="crop-card">
            <div className="crop-icon">🧺</div>

            <h3>Harvesting</h3>

            <p>
              Harvest crops at the appropriate maturity
              stage to maintain quality.
            </p>
          </div>

        </div>

      </section>

      {/* Tips */}

      <section className="crop-tips">

        <h2>Simple Farming Tips 🌿</h2>

        <div className="tips-container">

          <div className="tip">
            <span>✓</span>
            Test your soil before planting.
          </div>

          <div className="tip">
            <span>✓</span>
            Choose crops suitable for your local climate.
          </div>

          <div className="tip">
            <span>✓</span>
            Use water efficiently.
          </div>

          <div className="tip">
            <span>✓</span>
            Monitor crops regularly for pests and diseases.
          </div>

        </div>

      </section>

    </div>
  );
}

export default CropGuidance;