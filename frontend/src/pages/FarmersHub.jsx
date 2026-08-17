import "./farmersHub.css";

function FarmersHub() {
  const features = [
    {
      icon: "🌱",
      title: "Crop Guide",
      text: "Learn about crops, planting methods and crop care."
    },
    {
      icon: "🌦️",
      title: "Weather",
      text: "Check weather information useful for farming."
    },
    {
      icon: "🧑‍🌾",
      title: "Farming Tips",
      text: "Discover useful traditional and modern farming tips."
    },
    {
      icon: "🛒",
      title: "Market Prices",
      text: "Get information about agricultural market prices."
    },
    {
      icon: "🚜",
      title: "Farm Equipment",
      text: "Explore useful tools and equipment for farmers."
    },
    {
      icon: "💡",
      title: "Agri Ideas",
      text: "Discover new ideas and technologies for agriculture."
    }
  ];

  return (
    <div className="farmers-hub">

      {/* Hero */}

      <section className="hub-hero">

        <div className="hub-content">

          <span>🌾 Welcome Farmers</span>

          <h1>
            Farmers <strong>Hub</strong>
          </h1>

          <p>
            Everything you need to grow better,
            smarter and stronger.
          </p>

        </div>

      </section>

      {/* Features */}

      <section className="hub-section">

        <h2>Explore Farmer Resources</h2>

        <p className="hub-description">
          Useful information and resources created
          specially for the farming community.
        </p>

        <div className="hub-grid">

          {features.map((feature, index) => (

            <div className="hub-card" key={index}>

              <div className="hub-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.text}</p>

              <button>
                Explore →
              </button>

            </div>

          ))}

        </div>

      </section>

      {/* Bottom CTA */}

      <section className="hub-cta">

        <h2>
          Together We Grow 🌱
        </h2>

        <p>
          Better knowledge creates better farming.
        </p>

      </section>

    </div>
  );
}

export default FarmersHub;
