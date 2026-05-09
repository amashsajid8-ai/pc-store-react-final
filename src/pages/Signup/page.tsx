import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';
import { showToast } from '../../utils/toast';

function Signup() {
  const navigate = useNavigate();

  function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const pass    = (form.querySelector('#signup-pass') as HTMLInputElement).value;
    const confirm = (form.querySelector('#signup-confirm') as HTMLInputElement).value;
    if (pass !== confirm) { showToast('Passwords do not match!'); return; }
    showToast('Account created! Welcome to CoreMart 🎉');
    setTimeout(() => navigate('/dashboard'), 1800);
  }

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="form-container wide">
          <div className="form-header">
            <div>🚀</div>
            <h1>Create Account</h1>
            <p>Join thousands of happy CoreMart customers</p>
          </div>

          <form id="signup-form" onSubmit={handleSignup}>
            <div className="flex-row">
              <div>
                <label htmlFor="signup-fname">First Name</label>
                <input type="text" id="signup-fname" placeholder="John" required />
              </div>
              <div>
                <label htmlFor="signup-lname">Last Name</label>
                <input type="text" id="signup-lname" placeholder="Doe" required />
              </div>
            </div>
            <div>
              <label htmlFor="signup-email">Email Address</label>
              <input type="email" id="signup-email" placeholder="you@example.com" required />
            </div>
            <div>
              <label htmlFor="signup-phone">Phone Number</label>
              <input type="tel" id="signup-phone" placeholder="+1 (555) 000-0000" />
            </div>
            <div>
              <label htmlFor="signup-country">Country</label>
              <div className="select-container">
                <select id="signup-country">
                  <option value="">Select your country</option>
                  <option value="us">United States</option>
                  <option value="uk">United Kingdom</option>
                  <option value="ca">Canada</option>
                  <option value="au">Australia</option>
                  <option value="de">Germany</option>
                  <option value="fr">France</option>
                  <option value="pk">Pakistan</option>
                  <option value="in">India</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="signup-pass">Password</label>
              <input type="password" id="signup-pass" placeholder="Minimum 8 characters" minLength={8} required />
            </div>
            <div>
              <label htmlFor="signup-confirm">Confirm Password</label>
              <input type="password" id="signup-confirm" placeholder="Repeat password" required />
            </div>
            <div>
              <label className="terms-label">
                <input type="checkbox" id="agree-terms" required />
                I agree to CoreMart's <Link to="#">Terms of Service</Link> and <Link to="#">Privacy Policy</Link>
              </label>
            </div>
            <button type="submit" className="lg-button">Create Account</button>
          </form>

          <p className="form-footer-link">
            Already have an account? <Link to="/login">Sign in →</Link>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Signup;
