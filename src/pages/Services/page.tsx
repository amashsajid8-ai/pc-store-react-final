import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

function Services() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero-section services-hero">
        <h1>Our Services</h1>
        <p>We don't just sell parts — we back every purchase with world-class service and support.</p>
      </section>

      {/* SERVICES CARDS */}
      <div className="page">
        <div className="card-container">
          <div className="card service-card">
            <div className="service-icon">🚚</div>
            <h3>Fast &amp; Free Shipping</h3>
            <p>Free next-day delivery on all orders over $99. International shipping available to 50+ countries.</p>
          </div>
          <div className="card service-card">
            <div className="service-icon">🛡️</div>
            <h3>2-Year Warranty</h3>
            <p>Every product includes a 2-year manufacturer warranty. Extended plans available at checkout.</p>
          </div>
          <div className="card service-card">
            <div className="service-icon">💬</div>
            <h3>24/7 Tech Support</h3>
            <p>Certified hardware engineers available around the clock via live chat, phone and email.</p>
          </div>
          <div className="card service-card">
            <div className="service-icon">↩️</div>
            <h3>30-Day Returns</h3>
            <p>Not happy? Return any item within 30 days for a full refund — absolutely no questions asked.</p>
          </div>
          <div className="card service-card">
            <div className="service-icon">🔧</div>
            <h3>PC Build Service</h3>
            <p>Let our experts assemble your custom PC. Full build, cable management and stress-test included.</p>
          </div>
          <div className="card service-card">
            <div className="service-icon">🎁</div>
            <h3>Loyalty Rewards</h3>
            <p>Earn points on every purchase. Redeem for discounts, free products and exclusive member perks.</p>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <h2 className="how-it-works-heading">How It Works</h2>
        <p className="how-it-works-sub">Order in four simple steps</p>

        <div className="steps-row">
          <div className="step-item">
            <div className="step-number primary">1</div>
            <h4>Browse &amp; Pick</h4>
            <p>Explore 2,000+ products by category, brand or budget.</p>
          </div>
          <div className="step-item">
            <div className="step-number primary">2</div>
            <h4>Add to Cart</h4>
            <p>Compare specs, then add your items to the cart securely.</p>
          </div>
          <div className="step-item">
            <div className="step-number primary">3</div>
            <h4>Checkout</h4>
            <p>Pay securely with card, PayPal or crypto — SSL encrypted.</p>
          </div>
          <div className="step-item">
            <div className="step-number accent">4</div>
            <h4>Delivered!</h4>
            <p>Track your order live. Parts arrive at your door next day.</p>
          </div>
        </div>

        {/* SUPPORT TABLE */}
        <h2 className="section-heading">Support Plans</h2>
        <div className="table-container">
          <table className="support-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Basic (Free)</th>
                <th>Pro ($9.99/mo)</th>
                <th>Elite ($19.99/mo)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Email Support</td><td>✅</td><td>✅</td><td>✅</td></tr>
              <tr><td>Live Chat</td><td>❌</td><td>✅</td><td>✅</td></tr>
              <tr><td>Phone Support</td><td>❌</td><td>❌</td><td>✅</td></tr>
              <tr><td>Warranty Extension</td><td>1 year</td><td>2 years</td><td>3 years</td></tr>
              <tr><td>Free Returns</td><td>30 days</td><td>60 days</td><td>90 days</td></tr>
              <tr><td>Build Service Discount</td><td>❌</td><td>10%</td><td>25%</td></tr>
              <tr><td>Priority Shipping</td><td>❌</td><td>✅</td><td>✅ Same-day</td></tr>
            </tbody>
          </table>
        </div>

        <div className="service-cta">
          <Link to="/signup"><button className="lg-button">Get Started Free</button></Link>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Services;
