import ServiceCard from "../components/ServiceCard";
import "../styles/Services.css";

const services = [
  {
    title: "Website Design",
    description: "Clean and modern layouts that match your brand.",
    icon: "code",
  },
  {
    title: "Responsive Development",
    description: "Your website will work smoothly on all screen sizes.",
    icon: "mobile",
  },
  {
    title: "SEO Basics",
    description:
      "Improve your visibility with simple search optimization steps.",
    icon: "search",
  },
  {
    title: "Launch Support",
    description:
      "We help you publish and maintain your website with confidence.",
    icon: "rocket",
  },
];

function Services() {
  return (
    <main className="section">
      <div className="container">
        <h1 className="section-title">Our Services</h1>
        <p className="section-text">
          We offer simple and practical services for businesses that need a
          strong online presence.
        </p>

        <div className="service-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default Services;
