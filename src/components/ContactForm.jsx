function ContactForm() {
  return (
    <form className="contact-form">
      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input id="name" type="text" placeholder="Your name" />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" placeholder="Your email" />
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone Number</label>
        <input id="phone" type="tel" placeholder="Your phone" />
      </div>

      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea id="message" rows="4" placeholder="Write your message" />
      </div>

      <button className="btn" type="submit">
        Send Message
      </button>
    </form>
  );
}

export default ContactForm;
