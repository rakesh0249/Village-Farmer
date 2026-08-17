import "./LearnMore.css";

function LearnMore() {
  return (
    <div className="learn-page">

      {/* Hero */}

      <section className="learn-hero">
        <div className="learn-hero-content">

          <h1>
            Learn More About <span>Village Farmer</span> 🌾
          </h1>

          <p>
            Explore farming knowledge, modern agriculture,
            technology and opportunities.
          </p>

        </div>
      </section>

      {/* Content */}

      <section className="learn-section">

        <h2>What You Can Learn</h2>

        <p className="learn-intro">
          Village Farmer provides useful information to help
          farmers improve their knowledge and adopt better
          agricultural practices.
        </p>

        <div className="learn-cards">

          <div className="learn-card">
            <div className="learn-icon">🌱</div>

            <h3>Modern Farming</h3>

            <p>
              Learn modern farming methods and techniques
              to improve crop production.
            </p>
          </div>

          <div className="learn-card">
            <div className="learn-icon">🌾</div>

            <h3>Crop Knowledge</h3>

            <p>
              Understand crop selection, soil preparation,
              irrigation and harvesting.
            </p>
          </div>

          <div className="learn-card">
            <div className="learn-icon">🚜</div>

            <h3>Farm Equipment</h3>

            <p>
              Discover useful tools and modern machinery
              for agricultural activities.
            </p>
          </div>

          <div className="learn-card">
            <div className="learn-icon">💧</div>

            <h3>Water Management</h3>

            <p>
              Learn efficient irrigation and water
              conservation methods.
            </p>
          </div>

          <div className="learn-card">
            <div className="learn-icon">📱</div>

            <h3>Agri Technology</h3>

            <p>
              Explore how technology can make farming
              smarter and more efficient.
            </p>
          </div>

          <div className="learn-card">
            <div className="learn-icon">🤝</div>

            <h3>Farmer Community</h3>

            <p>
              Connect with farming communities and
              share knowledge and opportunities.
            </p>
          </div>

        </div>

      </section>

      {/* Bottom */}

      <section className="learn-bottom">

        <h2>Grow With Knowledge 🌱</h2>

        <p>
          Better knowledge leads to better farming and
          a better future.
        </p>

      </section>

    </div>
  );
}

export default LearnMore;