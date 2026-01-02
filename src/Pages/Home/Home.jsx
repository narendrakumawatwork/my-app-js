import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Elevate Your Lifestyle</h1>
          <p className="hero-subtitle">
            Curated collections of modern design, premium accessories, and
            timeless art. Discover the extraordinary.
          </p>
          <div className="hero-buttons">
            <Link to="/shop" className="btn-hero btn-hero-primary">
              Shop Now
            </Link>
            <Link to="/gallery" className="btn-hero btn-hero-secondary">
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-section container">
        <h2 className="section-title">Why Choose Lumina?</h2>
        <p className="section-subtitle">
          We are dedicated to quality, aesthetics, and master craftsmanship.
        </p>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>Premium Quality</h3>
            <p>
              Every item is hand-picked and verified for exceptional durability
              and finish.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📦</div>
            <h3>Fast Shipping</h3>
            <p>
              Global delivery with careful packaging to ensure your items arrive
              safely.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Secure Payment</h3>
            <p>
              Your transactions are protected with industry-standard encryption.
            </p>
          </div>
        </div>
      </section>

      {/* Promo Section: Shop */}
      <section className="container promo-section">
        <div className="promo-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
            alt="Shop Collection"
          />
        </div>
        <div className="promo-content">
          <h2>The Modern Collection</h2>
          <p>
            Explore our latest arrivals in fashion, home decor, and electronics.
            Designed for those who appreciate minimalism and functionality.
          </p>
          <Link to="/shop" className="btn-primary">
            Browse Shop
          </Link>
        </div>
      </section>

      {/* Promo Section: Gallery */}
      <section className="container promo-section" style={{ direction: "rtl" }}>
        <div className="promo-image" style={{ direction: "ltr" }}>
          <img
            src="https://images.unsplash.com/photo-1501084817091-a4f3d1d19e07?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
            alt="Art Gallery"
          />
        </div>
        <div className="promo-content" style={{ direction: "ltr" }}>
          <h2>Visual Inspiration</h2>
          <p>
            Immerse yourself in our curated gallery of stunning photography and
            art. A feast for the eyes and soul.
          </p>
          <Link to="/gallery" className="btn-primary">
            View Gallery
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="newsletter-box">
          <h2>Join Our Community</h2>
          <p>
            Subscribe to our newsletter for exclusive offers, design tips, and
            new arrivals.
          </p>
          <form
            className="newsletter-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="newsletter-input"
              required
            />
            <button type="submit" className="newsletter-btn">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
