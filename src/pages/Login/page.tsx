import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';
import { showToast } from '../../utils/toast';

function Login() {
  const navigate = useNavigate();

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    showToast('Login successful! Redirecting...');
    setTimeout(() => navigate('/dashboard'), 1500);
  }

  return (
    <>
      <Navbar />

      <div className="page">
        <div className="form-container">
          <div className="form-header">
            <div>🔐</div>
            <h1>Welcome Back</h1>
            <p>Sign in to your CoreMart account</p>
          </div>

          <form id="login-form" onSubmit={handleLogin}>
            <div>
              <label htmlFor="login-email">Email Address</label>
              <input type="email" id="login-email" placeholder="you@example.com" required />
            </div>
            <div>
              <label htmlFor="login-pass">Password</label>
              <input type="password" id="login-pass" placeholder="••••••••" required />
            </div>
            <div className="check-row">
              <label>
                <input type="checkbox" id="remember-me" /> Remember me
              </label>
              <button type="button" className="link-button">Forgot password?</button>
            </div>
            <button type="submit" className="lg-button">Sign In</button>
          </form>

          <p className="form-footer-link">
            Don't have an account? <Link to="/signup">Create one →</Link>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Login;
