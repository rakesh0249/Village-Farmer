import "./Services.css";
import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      icon: "🌾",
      title: "Smart Farming",
      description:
        "Learn modern farming techniques, crop management methods, and smart agricultural practices.",
      link: "/smart-farming",
    },

    {
      icon: "🚜",
      title: "Farm Equipment",
      description:
        "Find useful farming tools, machinery, and equipment to make agricultural work easier.",
      link: "/farm-equipment",
    },

    {
      icon: "🌱",
      title: "Crop Guidance",
      description:
        "Get useful information about crops, soil preparation, irrigation, and seasonal farming.",
      link: "/crop-guidance",
    },

    {
      icon: "🥬",
      title: "Fresh Products",
      description:
        "Connect farmers with customers and promote fresh and quality agricultural products.",
      link: "/fresh-products",
    },

    {
      icon: "💧",
      title: "Water Management",
      description:
        "Learn efficient irrigation methods and better ways to manage water resources.",
      link: "/water-management",
    },

    {
      icon: "🤝",
      title: "Farmer Support",
      description:
        "Build a strong farming community by sharing knowledge, ideas, and opportunities.",
      link: "/farmer-support",
    },
  ];

  return (
    <div className="services-page">

      {/* Hero Section */}

      <section className="services-hero">
        <div className="services-hero-content">

          <h1>
            Our <span>Services</span>
          </h1>

          <p>
            Supporting farmers with technology, knowledge,
            and better agricultural opportunities.
          </p>

        </div>
      </section>

      {/* Services */}

      <section className="services-section">

        <h2>What We Offer</h2>

        <p className="services-intro">
          Our services are designed to help farmers improve
          productivity, learn modern farming methods, and
          connect with the agricultural community.
        </p>

        <div className="services-container">

          {services.map((service, index) => (

            <div
              className="service-card"
              key={index}
            >

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>
                {service.description}
              </p>

              <Link to={service.link}className="learn-more">
                Open 
              </Link>

            </div>

          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="services-cta">

        <div>

          <h2>
            Let's Grow Together 🌱
          </h2>

          <p>
            Join our farming community and discover new
            opportunities for a better agricultural future.
          </p>

        </div>

      </section>

    </div>
  );
}

export default Services;