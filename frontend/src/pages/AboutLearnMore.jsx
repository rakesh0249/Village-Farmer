import "./AboutLearnMore.css";

function AboutLearnMore() {
  return (
    <div className="about-learn-page">

      {/* Hero */}
      <section className="about-learn-hero">
        <div>
          <h1>
            About <span>Village Farmer</span> 🌾
          </h1>

          <p>
            Learn more about our mission, vision and
            commitment to farmers.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="about-learn-content">

        <h2>Why Village Farmer?</h2>

        <p>
          Village Farmer is a digital platform created to
          connect farmers, agricultural communities and
          customers through technology.
        </p>

        <div className="about-learn-cards">

          <div className="about-learn-card">
            <div>🌱</div>
            <h3>Empowering Farmers</h3>
            <p>
              We help farmers access useful knowledge,
              modern farming ideas and opportunities.
            </p>
          </div>

          <div className="about-learn-card">
            <div>💡</div>
            <h3>Innovation</h3>
            <p>
              We encourage the use of technology and
              innovative ideas in agriculture.
            </p>
          </div>

          <div className="about-learn-card">
            <div>🤝</div>
            <h3>Community</h3>
            <p>
              We believe farmers become stronger when
              they learn and grow together.
            </p>
          </div>

        </div>

      </section>

      {/* Mission */}
      <section className="about-learn-mission">

        <h2>Our Mission 🌱</h2>

        <p>
          To provide farmers with useful agricultural
          information, modern farming knowledge and
          digital opportunities that can help improve
          their livelihood.
        </p>

      </section>

    </div>
  );
}

export default AboutLearnMore;