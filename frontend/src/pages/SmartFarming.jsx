import "./SmartFarming.css";

function SmartFarming() {
  return (
    <div className="smart-farming-page">

      <section className="smart-hero">
        <h1>Smart Farming 🌱</h1>

        <p>
          Modern technology for better farming,
          better crops and better results.
        </p>
      </section>

      <section className="smart-content">

        <h2>Learn Smart Farming</h2>

        <p>
          Smart farming uses modern technology to help
          farmers improve productivity, reduce costs and
          make better farming decisions.
        </p>

        <div className="smart-cards">

           <a
          href="https://www.weatherandradar.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="smart-card weather-card">
          <span>🌦️</span>

          <h3>Weather Monitoring</h3>

          <p>
            Use weather information to plan irrigation,
            planting and harvesting.
          </p>
          </a>

            <a
            href="https://www.indiawaterportal.org/agriculture/farm/exploring-smart-irrigation-drip-and-sprinkler-systems"
            target="_blank"
            rel="noopener noreferrer"
            className="smart-card">
            <span>💧</span>

            <h3>Smart Irrigation</h3>

            <p>
              Save water by providing crops with the right
              amount of water at the right time.
            </p>
          </a>

          <a
            href="https://smartertechnologies.com/blog/smart-farming-technologies/"
            target="_blank"
            rel="noopener noreferrer"
            className="smart-card">
            <span>📱</span>

            <h3>Technology</h3>

            <p>
              Use digital tools and technology to monitor
              and manage your farm.
            </p>
          </a>

          <a
            href="https://heliospectra.com/blog/smart-farming-with-data-driven-agriculture/"
            target="_blank"
            rel="noopener noreferrer"
            className="smart-card">
            <span>📊</span>

            <h3>Farm Data</h3>

            <p>
              Understand crop and farm data to make
              smarter decisions.
            </p>
          </a>

        </div>

      </section>

    </div>
  );
}

export default SmartFarming;