import { useEffect, useState } from "react";
import "./About.css";
import { Link } from "react-router-dom";

function Counter({ end, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 30);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <h2>
      {count}
      {suffix}
    </h2>
  );
}

function About() {
  return (
    <div className="about-page">

      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>
            About <span>Village Farmer</span>
          </h1>

          <p>
            Empowering farmers with technology, knowledge,
            and better opportunities.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="about-content">

        <div className="about-image">
          <div className="farmer-icon">👨‍🌾</div>
        </div>

        <div className="about-text">
          <h2>Who We Are</h2>

          <p>
            Village Farmer is a digital platform created to
            connect farmers, agricultural communities, and
            customers in one place.
          </p>

          <p>
            Our goal is to make modern agricultural information
            easily accessible and help farmers discover better
            ways to improve their farming and livelihood.
          </p>
          <Link to="/about-learn-more"className="about-btn">
          Learn More 
          </Link>

          
        </div>

      </section>

      {/* Mission & Vision */}
      <section className="mission-section">

        <h2>Our Mission & Vision</h2>

        <div className="mission-container">

          <div className="mission-card">
            <div className="mission-icon">🌱</div>

            <h3>Our Mission</h3>

            <p>
              To support farmers by providing useful agricultural
              information, modern farming ideas, and digital
              opportunities.
            </p>
          </div>

          <div className="mission-card">
            <div className="mission-icon">🌍</div>

            <h3>Our Vision</h3>

            <p>
              To build a connected farming community where
              technology helps farmers grow better and live better.
            </p>
          </div>

          <div className="mission-card">
            <div className="mission-icon">🤝</div>

            <h3>Our Values</h3>

            <p>
              We believe in trust, sustainability, community,
              innovation, and respect for farmers.
            </p>
          </div>

        </div>

      </section>

      {/* Statistics */}
      <section className="stats">

        <div className="stat-box">
          <Counter end={100} suffix="+" />
          <p>Farmers</p>
        </div>

        <div className="stat-box">
          <Counter end={50} suffix="+" />
          <p>Villages</p>
        </div>

        <div className="stat-box">
          <Counter end={25} suffix="+" />
          <p>Products</p>
        </div>

        <div className="stat-box">
          <Counter end={100} suffix="%" />
          <p>Commitment</p>
        </div>

      </section>

    </div>
  );
}

export default About;