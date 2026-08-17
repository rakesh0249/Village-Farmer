import "./FreshProducts.css";

function FreshProducts() {
  return (
    <div className="fresh-products-page">

      {/* Hero */}

      <section className="fresh-hero">
        <div className="fresh-hero-content">
          <h1>
            Fresh <span>Products</span> 🥬
          </h1>

          <p>
            Fresh and quality agricultural products directly
            connected with farmers and customers.
          </p>
        </div>
      </section>

      {/* Products */}

      <section className="fresh-section">

        <h2>Fresh From Our Farms</h2>

        <p className="fresh-intro">
          Discover fresh agricultural products and support
          local farmers by choosing quality farm produce.
        </p>

        <div className="fresh-cards">

          <div className="fresh-card">
            <div className="fresh-icon">🥬</div>

            <h3>Fresh Vegetables</h3>

            <p>
              Freshly harvested vegetables produced by
              local farmers.
            </p>

          </div>

          <div className="fresh-card">
            <div className="fresh-icon">🍎</div>

            <h3>Fresh Fruits</h3>

            <p>
              Healthy and naturally grown fruits from
              agricultural farms.
            </p>

          </div>

          <div className="fresh-card">
            <div className="fresh-icon">🌾</div>

            <h3>Grains</h3>

            <p>
              Quality grains and cereals supplied by
              farming communities.
            </p>

          </div>

          <div className="fresh-card">
            <div className="fresh-icon">🥛</div>

            <h3>Dairy Products</h3>

            <p>
              Fresh dairy products from trusted local
              farming communities.
            </p>

          </div>

          <div className="fresh-card">
            <div className="fresh-icon">🥥</div>

            <h3>Natural Products</h3>

            <p>
              Naturally produced agricultural products
              from local farms.
            </p>

          </div>

          <div className="fresh-card">
            <div className="fresh-icon">🧺</div>

            <h3>Farm Produce</h3>

            <p>
              A variety of quality farm produce available
              from local farmers.
            </p>

          </div>

        </div>

      </section>

      {/* Farmer CTA */}

      <section className="fresh-cta">

        <h2>Support Local Farmers 🌱</h2>

        <p>
          Choose fresh farm products and help build a
          stronger farming community.
        </p>

      </section>

    </div>
  );
}

export default FreshProducts;