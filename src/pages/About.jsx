import "../styles/About.css";

function About() {
  return (
    <main className="section">
      <div className="container">
        <h1 className="section-title">About Askeva Studio</h1>
        <p className="section-text">
          We are a small web development team that helps businesses create
          modern and user-friendly websites.
        </p>

        <div className="about-grid">
          <article className="info-card">
            <h3>Our Mission</h3>
            <p>
              To build simple websites that help businesses grow and connect
              with customers.
            </p>
          </article>

          <article className="info-card">
            <h3>Our Vision</h3>
            <p>
              To become a trusted partner for digital growth through clear
              design and smart solutions.
            </p>
          </article>
        </div>

        <div className="about-grid second-grid">
          <article className="info-card">
            <h3>Why Choose Us</h3>
            <p>
              We keep our work beginner-friendly, practical, and professional.
            </p>
          </article>

          <article className="info-card">
            <h3>Our Team</h3>
            <p>
              We combine creativity, coding, and support to deliver websites
              that make an impact.
            </p>
          </article>
        </div>
      </div>
    </main>
  );
}

export default About;
