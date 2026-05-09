import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar   from './components/Navbar/page';
import Footer   from './components/Footer/page';
import Login    from './pages/Login/page';
import Signup   from './pages/Signup/page';
import Dashboard from './pages/Dashboard/page';
import Services from './pages/Services/page';
import Contact  from './pages/Contact/page';
import Products from './pages/Products/page';

/* ── HOME PAGE ───────────────────────────────────────────── */
function Home() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero-section index-hero">
        <h1>Build Your Dream PC with <span>CoreMart</span></h1>
        <p>Premium CPUs, GPUs, RAM, Storage &amp; more — fast delivery, best prices, expert support.</p>
        <div>
          <Link to="/products"><button className="lg-button">Shop Now 🚀</button></Link>
          <Link to="/products"><button className="lg-button border-button">Compare Parts</button></Link>
        </div>
      </section>

      {/* CATEGORY CARDS */}
      <div className="card-container">
        <div className="card">
          <img src="/images/img1.png" alt="CPU" />
          <h3>CPUs</h3>
          <p>Intel &amp; AMD processors</p>
          <Link to="/products?cat=cpu"><button className="sm-button">Shop CPUs</button></Link>
        </div>
        <div className="card">
          <img src="/images/img2.png" alt="GPU" />
          <h3>GPUs</h3>
          <p>NVIDIA &amp; AMD graphics cards</p>
          <Link to="/products?cat=gpu"><button className="sm-button">Shop GPUs</button></Link>
        </div>
        <div className="card">
          <img src="/images/img3.png" alt="RAM" />
          <h3>RAM</h3>
          <p>DDR4 &amp; DDR5 memory kits</p>
          <Link to="/products?cat=ram"><button className="sm-button">Shop RAM</button></Link>
        </div>
        <div className="card">
          <img src="/images/img4.png" alt="Storage" />
          <h3>Storage</h3>
          <p>NVMe SSDs &amp; HDDs</p>
          <Link to="/products?cat=storage"><button className="sm-button">Shop Storage</button></Link>
        </div>
        <div className="card">
          <img src="/images/img5.png" alt="Motherboard" />
          <h3>Motherboards</h3>
          <p>ATX, mATX &amp; ITX boards</p>
          <Link to="/products?cat=motherboard"><button className="sm-button">Shop MBs</button></Link>
        </div>
        <div className="card">
          <img src="/images/img6.png" alt="PSU" />
          <h3>Power Supplies</h3>
          <p>80+ Gold &amp; Platinum PSUs</p>
          <Link to="/products?cat=psu"><button className="sm-button">Shop PSUs</button></Link>
        </div>
      </div>

      <Footer />
    </>
  );
}

/* ── APP + ROUTING ───────────────────────────────────────── */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/login"     element={<Login />} />
        <Route path="/signup"    element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/services"  element={<Services />} />
        <Route path="/contact"   element={<Contact />} />
        <Route path="/products"  element={<Products />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
