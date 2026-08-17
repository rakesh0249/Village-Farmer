import "./DiscoverMore.css";

function DiscoverMore() {
  return (
    <div className="discover-page">

      {/* Hero */}

      <section className="discover-hero">
        <div className="discover-hero-content">

          <h1>
            Discover <span>Village Farmer</span> 🌾
          </h1>

          <p>
            Explore modern agriculture, farming knowledge,
            technology, and opportunities for farmers.
          </p>

        </div>
      </section>

      {/* About */}

      <section className="discover-section">

        <h2>Discover More About Us</h2>

        <p className="discover-intro">
          Village Farmer is a digital platform designed to
          connect farmers with useful agricultural information,
          modern farming ideas, and better opportunities.
        </p>

        <div className="discover-cards">

          <div className="discover-card">
            <div className="discover-icon">🌱</div>

            <h3>Modern Farming</h3>

            <p>
              Learn modern farming techniques and smart
              agricultural practices.
            </p>
          </div>

          <div className="discover-card">
            <div className="discover-icon">🚜</div>

            <h3>Farm Technology</h3>

            <p>
              Discover useful farming equipment and
              agricultural technologies.
            </p>
          </div>

          <div className="discover-card">
            <div className="discover-icon">🤝</div>

            <h3>Farmer Community</h3>

            <p>
              Connect farmers and share knowledge,
              experiences, and opportunities.
            </p>
          </div>

        </div>

      </section>

      {/* Mission */}

      <section className="discover-mission">

        <h2>Our Goal 🌾</h2>

        <p>
          Our goal is to make agricultural knowledge and
          digital opportunities easily accessible to farmers
          and farming communities.
        </p>

      </section>

    </div>
  );
}

export default DiscoverMore;