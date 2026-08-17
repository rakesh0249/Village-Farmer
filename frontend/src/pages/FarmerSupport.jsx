import "./FarmerSupport.css";

function FarmerSupport() {
  return (
    <div className="farmer-support-page">

      {/* Hero */}
      <section className="support-hero">
        <div className="support-hero-content">
          <h1>
            Farmer <span>Support</span> 🤝
          </h1>

          <p>
            Supporting farmers with knowledge, guidance,
            opportunities, and a strong farming community.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="support-section">

        <h2>How We Support Farmers</h2>

        <p className="support-intro">
          Our goal is to help farmers access useful information,
          improve their farming practices, and discover better
          opportunities.
        </p>

        <div className="support-cards">

          <div className="support-card">
            <div className="support-icon">📚</div>

            <h3>Farming Knowledge</h3>

            <p>
              Get useful information about modern farming
              methods, crops, soil, and agriculture.
            </p>
          </div>

          <div className="support-card">
            <div className="support-icon">💰</div>

            <h3>Market Opportunities</h3>

            <p>
              Learn about agricultural markets and opportunities
              to connect farmers with customers.
            </p>
          </div>

          <div className="support-card">
            <div className="support-icon">🌱</div>

            <h3>Crop Support</h3>

            <p>
              Get guidance on crop selection, irrigation,
              soil preparation, and harvesting.
            </p>
          </div>

          <div className="support-card">
            <div className="support-icon">📱</div>

            <h3>Digital Support</h3>

            <p>
              Use digital technology to access farming
              information and agricultural resources.
            </p>
          </div>

          <div className="support-card">
            <div className="support-icon">🤝</div>

            <h3>Community</h3>

            <p>
              Connect with other farmers and share farming
              knowledge, ideas, and experiences.
            </p>
          </div>

          <div className="support-card">
            <div className="support-icon">☎️</div>

            <h3>Farmer Assistance</h3>

            <p>
              Get support and useful guidance whenever you
              need help with farming activities.
            </p>
          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="support-cta">

        <h2>Together We Grow 🌾</h2>

        <p>
          Strong farmers build strong communities.
          Let's grow together.
        </p>

      </section>

    </div>
  );
}

export default FarmerSupport;