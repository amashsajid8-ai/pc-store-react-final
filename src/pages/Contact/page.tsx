import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';
import { showToast } from '../../utils/toast';

function Contact() {
  function handleContact(e: React.FormEvent) {
    e.preventDefault();
    showToast("Message sent! We'll reply within 2 hours ✅");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero-section contact-hero">
        <h1>Get In Touch</h1>
        <p>Have a question, need help with an order, or want to build a custom PC? We'd love to hear from you.</p>
      </section>

      <div className="page">
        {/* INFO CARDS */}
        <div className="card-container">
          <div className="card info-card">
            <div className="info-icon">📍</div>
            <h3>Our Address</h3>
            <p>1420 Silicon Valley Blvd,<br />San Jose, CA 95101, USA</p>
          </div>
          <div className="card info-card">
            <div className="info-icon">📞</div>
            <h3>Phone</h3>
            <p>+1 (800) 555-0199<br />Mon–Fri, 9am–6pm PST</p>
          </div>
          <div className="card info-card">
            <div className="info-icon">✉️</div>
            <h3>Email</h3>
            <p>support@coremart.com<br />Response within 2 hours</p>
          </div>
          <div className="card info-card">
            <div className="info-icon">💬</div>
            <h3>Live Chat</h3>
            <p>Available 24/7 via the chat widget in the bottom right corner.</p>
          </div>
        </div>

        {/* CONTACT FORM + FAQ */}
        <div className="contact-layout">
          <div className="form-container contact-form-wrap">
            <h2>Send a Message</h2>
            <p>Fill out the form and we'll get back to you within 2 hours.</p>
            <form onSubmit={handleContact}>
              <div className="flex-row">
                <div>
                  <label htmlFor="c-fname">First Name</label>
                  <input type="text" id="c-fname" placeholder="John" required />
                </div>
                <div>
                  <label htmlFor="c-lname">Last Name</label>
                  <input type="text" id="c-lname" placeholder="Doe" required />
                </div>
              </div>
              <div>
                <label htmlFor="c-email">Email</label>
                <input type="email" id="c-email" placeholder="you@example.com" required />
              </div>
              <div>
                <label htmlFor="c-subject">Subject</label>
                <div className="select-container">
                  <select id="c-subject">
                    <option value="">Select a topic</option>
                    <option>Order Status</option>
                    <option>Product Enquiry</option>
                    <option>Return &amp; Refund</option>
                    <option>Technical Support</option>
                    <option>PC Build Service</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="c-msg">Message</label>
                <textarea id="c-msg" placeholder="Describe your issue or question..." required></textarea>
              </div>
              <button type="submit">Send Message 🚀</button>
            </form>
          </div>

          {/* FAQ */}
          <div className="faq-col">
            <h2>Frequently Asked</h2>
            <div className="faq-list">
              <div className="faq-item">
                <h4>When will my order arrive?</h4>
                <p>Standard orders ship in 1–2 business days. Next-day delivery available for orders placed before 2pm.</p>
              </div>
              <div className="faq-item">
                <h4>How do I return a product?</h4>
                <p>Log into your dashboard, select your order, and click "Request Return." We'll email you a prepaid label.</p>
              </div>
              <div className="faq-item">
                <h4>Do you offer bulk discounts?</h4>
                <p>Yes! Orders of 5+ units of the same product qualify for 10–20% off. Contact our sales team.</p>
              </div>
              <div className="faq-item">
                <h4>Are all products genuine?</h4>
                <p>100%. We source directly from manufacturers and authorised distributors only. Every item is authenticated.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Contact;
