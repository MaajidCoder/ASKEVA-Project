import { FaCode, FaMobileAlt, FaSearch, FaRocket } from "react-icons/fa";

const iconMap = {
  code: <FaCode />,
  mobile: <FaMobileAlt />,
  search: <FaSearch />,
  rocket: <FaRocket />,
};

function ServiceCard({ title, description, icon }) {
  return (
    <article className="service-card">
      <div className="service-icon">{iconMap[icon]}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="btn service-btn">Learn More</button>
    </article>
  );
}

export default ServiceCard;
