import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Welcome to <span>Village Farmer</span>
          </h1>

          <p>
            Connecting farmers, villages, and agriculture
            with a better digital future.
          </p>

          <div className="hero-buttons">
           <Link to="/farmers-hub" className="primary-btn">
           Explore Now 
          </Link>

            <Link to="/learn-more" className="secondary-btn">
              Learn More 
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <h2>Our Services</h2>

        <div className="feature-container">

          <div className="feature-card">
            <div className="icon">🌾</div>
            <h3>Smart Farming</h3>
            <p>
              Learn modern farming techniques and improve
              your agricultural productivity.
            </p>
          </div>

          <div className="feature-card">
            <div className="icon">🚜</div>
            <h3>Farm Equipment</h3>
            <p>
              Discover useful tools and equipment for
              efficient farming.
            </p>
          </div>

          <div className="feature-card">
            <div className="icon">🥬</div>
            <h3>Fresh Products</h3>
            <p>
              Connect farmers with customers and promote
              fresh agricultural products.
            </p>
          </div>

        </div>
      </section>

      {/* AI Farmer Assistant */}

<section className="ai-farmer-section">
  <div className="ai-farmer-content">

    <div className="ai-farmer-icon">
      🤖🌾
    </div>

    <div className="ai-farmer-text">
      <span className="ai-badge">SMART FARMING</span>

      <h2>
        AI Farmer <span>Assistant</span>
      </h2>

      <p>
        Get smart farming guidance with AI. Ask questions
        about crops, irrigation, soil, diseases, and modern
        farming techniques.
      </p>

      <Link
        to="/ai-farmer-assistant"
        className="ai-assistant-btn"
      >
        Ask AI Assistant →
      </Link>
    </div>

  </div>
</section>

      {/* About */}
      <section className="about-home">
        <div>
          <h2>Empowering Our Farmers</h2>

          <p>
            Village Farmer is a platform designed to support
            farmers and rural communities by connecting
            agriculture with technology.
          </p>

          <Link to="/discover-more" className="primary-btn">
          Discover More 
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;