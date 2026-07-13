import "../styles/Home.css";

function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div>
          <p className="hero-badge">Web Development Made Simple</p>
          <h1>Grow your business with a modern website.</h1>
          <p className="hero-text">
            We create clean, fast, and professional websites for startups and
            growing businesses.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#features">
              Explore Features
            </a>
            <a className="btn btn-secondary" href="/contact">
              Contact Us
            </a>
          </div>
        </div>

        <div className="hero-card">
          <h3>Why choose us?</h3>
          <ul>
            <li>Responsive layouts</li>
            <li>Fast performance</li>
            <li>Simple maintenance</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Hero;
