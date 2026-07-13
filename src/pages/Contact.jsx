import ContactForm from "../components/ContactForm";
import "../styles/Contact.css";

function Contact() {
  return (
    <main className="section">
      <div className="container contact-grid">
        <section>
          <h1 className="section-title">Contact Us</h1>
          <p className="section-text">
            Tell us about your project and we will be happy to help.
          </p>

          <div className="contact-card">
            <h3>Company Address</h3>
            <p>123 Business Street, Nairobi, Kenya</p>
          </div>

          <div className="contact-card">
            <h3>Email</h3>
            <p>hello@askevastudio.com</p>
          </div>

          <div className="contact-card">
            <h3>Phone</h3>
            <p>+254 700 000 000</p>
          </div>
        </section>

        <section>
          <ContactForm />
        </section>
      </div>

      <div className="container map-box">
        <h3>Find us</h3>
        <div className="map-placeholder">Google Maps Placeholder</div>
      </div>
    </main>
  );
}

export default Contact;
