import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import "../styles/Home.css";

const features = [
  {
    title: "Fast Websites",
    text: "We build websites that load quickly and feel smooth to use.",
  },
  {
    title: "Mobile Friendly",
    text: "Your site will look great on phones, tablets, and desktops.",
  },
  {
    title: "Easy to Manage",
    text: "Simple structure and clean code make future updates easy.",
  },
];

function Home() {
  return (
    <main>
      <Hero />

      <section id="features" className="section">
        <div className="container">
          <h2 className="section-title">Why clients choose us</h2>
          <p className="section-text">
            We focus on clear design, strong performance, and simple user
            experience.
          </p>

          <div className="card-grid">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                text={feature.text}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section callout-section">
        <div className="container callout-box">
          <h2>Ready to build your next project?</h2>
          <p>
            Let us help you create a website that looks professional and works
            well.
          </p>
          <a className="btn" href="/contact">
            Start a Project
          </a>
        </div>
      </section>
    </main>
  );
}

export default Home;
