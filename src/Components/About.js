function About() {
  return (

    <div className="about-page">

      {/* About Header */}

      <div className="about-header">

        <h1>About Dream Travel</h1>

        <p>
          We help travelers discover the most beautiful
          destinations around the world with comfort and safety.
        </p>

      </div>

      {/* About Content */}

      <div className="about-main">

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            alt="Travel"
          />

        </div>

        <div className="about-content">

          <h2>Why Choose Us?</h2>

          <p>
            Dream Travel provides unforgettable travel experiences
            with affordable packages, luxury hotels,
            and professional tour guides.
          </p>

          <ul>

            <li>✔ Affordable Travel Packages</li>

            <li>✔ Safe and Comfortable Trips</li>

            <li>✔ Experienced Tour Guides</li>

            <li>✔ 24/7 Customer Support</li>

          </ul>

          <button>
            Learn More
          </button>

        </div>

      </div>

      {/* Services Cards */}

      <div className="service-section">

        <h1>Our Services</h1>

        <div className="service-cards">

          <div className="service-card">

            <img
              src="https://images.unsplash.com/photo-1493558103817-58b2924bce98"
              alt="Hotel"
            />

            <h2>Luxury Hotels</h2>

            <p>
              Enjoy premium hotel stays with world-class facilities.
            </p>

          </div>

          <div className="service-card">

            <img
              src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963"
              alt="Guide"
            />

            <h2>Tour Guides</h2>

            <p>
              Professional guides to help you explore every destination.
            </p>

          </div>

          <div className="service-card">

            <img
              src="https://images.unsplash.com/photo-1527631746610-bca00a040d60"
              alt="Support"
            />

            <h2>24/7 Support</h2>

            <p>
              Friendly support team available anytime for travelers.
            </p>

          </div>

        </div>

      </div>

    </div>

  );
}

export default About;