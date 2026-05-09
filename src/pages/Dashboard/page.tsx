import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';
import { showToast } from '../../utils/toast';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement, Filler);

/* ── Stock Data ─────────────────────────────────────────── */
const INITIAL_STOCK = [
  { id: 'STK-001', name: 'Intel Core i9-13900K',   category: 'CPU',         qty: 42, price: 579  },
  { id: 'STK-002', name: 'AMD Ryzen 9 7950X',       category: 'CPU',         qty: 33, price: 699  },
  { id: 'STK-003', name: 'NVIDIA RTX 4080 Super',   category: 'GPU',         qty: 18, price: 999  },
  { id: 'STK-004', name: 'AMD Radeon RX 7900 XTX',  category: 'GPU',         qty: 9,  price: 899  },
  { id: 'STK-005', name: 'G.Skill Trident Z5 32GB', category: 'RAM',         qty: 65, price: 189  },
  { id: 'STK-006', name: 'Corsair Vengeance 64GB',  category: 'RAM',         qty: 28, price: 249  },
  { id: 'STK-007', name: 'Samsung 990 Pro 2TB',     category: 'Storage',     qty: 30, price: 229  },
  { id: 'STK-008', name: 'WD Black SN850X 4TB',     category: 'Storage',     qty: 22, price: 319  },
  { id: 'STK-009', name: 'ASUS ROG Maximus Z790',   category: 'Motherboard', qty: 14, price: 599  },
  { id: 'STK-010', name: 'Corsair RM1000x',         category: 'PSU',         qty: 27, price: 185  },
];

const CHART_COLORS = ['#2563eb','#ff6b35','#10b981','#f59e0b','#8b5cf6','#ec4899'];
const CHART_LABELS = ['CPU','GPU','RAM','Storage','Motherboard','PSU'];
const CHART_QTY    = [75, 27, 93, 52, 14, 27];

type PanelMode = 'view' | 'insert' | 'update' | 'delete' | null;

function Dashboard() {
  const [activePanel, setActivePanel] = useState<PanelMode>(null);
  const [stockData, setStockData]     = useState(INITIAL_STOCK);

  /* Insert form state */
  const [insName,  setInsName]  = useState('');
  const [insCat,   setInsCat]   = useState('CPU');
  const [insQty,   setInsQty]   = useState('');
  const [insPrice, setInsPrice] = useState('');
  const [insDesc,  setInsDesc]  = useState('');

  /* Update form state */
  const [updId,    setUpdId]    = useState('');
  const [updName,  setUpdName]  = useState('');
  const [updQty,   setUpdQty]   = useState('');
  const [updPrice, setUpdPrice] = useState('');

  /* Delete form state */
  const [delId, setDelId] = useState('');

  function fillUpdateForm(id: string) {
    setUpdId(id);
    const item = stockData.find(s => s.id === id);
    if (item) {
      setUpdName(item.name);
      setUpdQty(String(item.qty));
      setUpdPrice(String(item.price));
    }
  }

  function handleInsert(e: React.FormEvent) {
    e.preventDefault();
    const newItem = { id: `STK-${String(stockData.length + 1).padStart(3,'0')}`, name: insName, category: insCat, qty: Number(insQty), price: Number(insPrice) };
    setStockData(prev => [...prev, newItem]);
    showToast(`✅ "${insName}" added to stock!`);
    setInsName(''); setInsCat('CPU'); setInsQty(''); setInsPrice(''); setInsDesc('');
    setActivePanel(null);
  }

  function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!updId) { showToast('⚠️ Please select a product first.'); return; }
    setStockData(prev => prev.map(s => s.id === updId ? { ...s, name: updName, qty: Number(updQty), price: Number(updPrice) } : s));
    showToast('✅ Stock record updated successfully!');
    setUpdId(''); setUpdName(''); setUpdQty(''); setUpdPrice('');
    setActivePanel(null);
  }

  function handleDelete(e: React.FormEvent) {
    e.preventDefault();
    if (!delId) { showToast('⚠️ Please select a product to delete.'); return; }
    const item = stockData.find(s => s.id === delId);
    setStockData(prev => prev.filter(s => s.id !== delId));
    showToast(`🗑️ "${item?.name}" removed from stock.`);
    setDelId('');
    setActivePanel(null);
  }

  function handleSettingsSave(e: React.FormEvent) {
    e.preventDefault();
    showToast('✅ Settings saved!');
  }

  const badgeCls = (qty: number) => qty > 20 ? 'badge badge-green' : qty > 5 ? 'badge badge-yellow' : 'badge badge-red';
  const badgeLbl = (qty: number) => qty > 20 ? 'In Stock' : qty > 5 ? 'Low Stock' : 'Critical';

  /* Chart data */
  const barData = {
    labels: CHART_LABELS,
    datasets: [{ label: 'Units in Stock', data: CHART_QTY, backgroundColor: CHART_COLORS, borderRadius: 8, borderSkipped: false as false }],
  };
  const doughnutData = {
    labels: CHART_LABELS,
    datasets: [{ data: CHART_QTY, backgroundColor: CHART_COLORS, hoverOffset: 12, borderWidth: 3 }],
  };
  const lineData = {
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    datasets: [{
      label: 'Revenue ($)', fill: true,
      data: [12400,18900,14200,22000,19500,27000,24500,31000,28000,33500,29000,41000],
      borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,0.10)',
      tension: 0.4, pointBackgroundColor: '#2563eb', pointRadius: 5, pointHoverRadius: 8,
    }],
  };

  return (
    <>
      <Navbar />

      <div className="page">

        {/* WELCOME BANNER */}
        <div className="welcome-banner">
          <div>
            <h1>👋 Welcome back, John!</h1>
            <p>Member since January 2024 · Gold Member · Last login: Today, 9:42 AM</p>
          </div>
          <div>
            <Link to="/products"><button className="border-button">Browse Products</button></Link>
          </div>
        </div>

        {/* QUICK ACTION CARDS */}
        <h2 className="dash-section-title">⚡ Stock Management</h2>
        <p className="dash-section-sub">Manage your inventory with quick one-click actions</p>

        <div className="quick-actions-grid">
          <div className="quick-action-card view-card" onClick={() => setActivePanel(activePanel === 'view' ? null : 'view')}>
            <div className="qa-icon">📦</div>
            <div className="qa-body"><h3>View All Stock</h3><p>Browse the complete inventory database</p></div>
            <div className="qa-arrow">→</div>
          </div>
          <div className="quick-action-card insert-card" onClick={() => setActivePanel(activePanel === 'insert' ? null : 'insert')}>
            <div className="qa-icon">➕</div>
            <div className="qa-body"><h3>Insert New Stock</h3><p>Add a new product to the inventory</p></div>
            <div className="qa-arrow">→</div>
          </div>
          <div className="quick-action-card update-card" onClick={() => setActivePanel(activePanel === 'update' ? null : 'update')}>
            <div className="qa-icon">✏️</div>
            <div className="qa-body"><h3>Update Stock</h3><p>Modify existing product details or quantity</p></div>
            <div className="qa-arrow">→</div>
          </div>
          <div className="quick-action-card delete-card" onClick={() => setActivePanel(activePanel === 'delete' ? null : 'delete')}>
            <div className="qa-icon">🗑️</div>
            <div className="qa-body"><h3>Delete Stock</h3><p>Remove a product from the inventory</p></div>
            <div className="qa-arrow">→</div>
          </div>
        </div>

        {/* STOCK PANEL */}
        {activePanel && (
          <div className="stock-panel">
            {/* VIEW */}
            {activePanel === 'view' && (
              <>
                <div className="sp-header">
                  <h3>📦 All Stock Records</h3>
                  <button className="tiny-button border-button" onClick={() => setActivePanel(null)}>✕ Close</button>
                </div>
                <div className="table-container">
                  <table>
                    <thead><tr><th>ID</th><th>Product</th><th>Category</th><th>Qty</th><th>Price</th><th>Status</th></tr></thead>
                    <tbody>
                      {stockData.map(s => (
                        <tr key={s.id}>
                          <td>{s.id}</td><td>{s.name}</td><td>{s.category}</td>
                          <td>{s.qty}</td><td>${s.price}</td>
                          <td><span className={badgeCls(s.qty)}>{badgeLbl(s.qty)}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* INSERT */}
            {activePanel === 'insert' && (
              <>
                <div className="sp-header">
                  <h3>➕ Insert New Stock</h3>
                  <button className="tiny-button border-button" onClick={() => setActivePanel(null)}>✕ Close</button>
                </div>
                <form className="sp-form" onSubmit={handleInsert}>
                  <div className="flex-row">
                    <div>
                      <label htmlFor="ins-name">Product Name</label>
                      <input type="text" id="ins-name" placeholder="e.g. RTX 5090" required value={insName} onChange={e => setInsName(e.target.value)} />
                    </div>
                    <div>
                      <label htmlFor="ins-cat">Category</label>
                      <div className="select-container">
                        <select id="ins-cat" value={insCat} onChange={e => setInsCat(e.target.value)}>
                          <option>CPU</option><option>GPU</option><option>RAM</option>
                          <option>Storage</option><option>Motherboard</option><option>PSU</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="flex-row">
                    <div>
                      <label htmlFor="ins-qty">Quantity</label>
                      <input type="number" id="ins-qty" placeholder="e.g. 50" min="0" required value={insQty} onChange={e => setInsQty(e.target.value)} />
                    </div>
                    <div>
                      <label htmlFor="ins-price">Price ($)</label>
                      <input type="number" id="ins-price" placeholder="e.g. 1299" min="0" step="0.01" required value={insPrice} onChange={e => setInsPrice(e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="ins-desc">Description</label>
                    <textarea id="ins-desc" placeholder="Brief product description..." value={insDesc} onChange={e => setInsDesc(e.target.value)}></textarea>
                  </div>
                  <button type="submit">➕ Add to Stock</button>
                </form>
              </>
            )}

            {/* UPDATE */}
            {activePanel === 'update' && (
              <>
                <div className="sp-header">
                  <h3>✏️ Update Stock</h3>
                  <button className="tiny-button border-button" onClick={() => setActivePanel(null)}>✕ Close</button>
                </div>
                <form className="sp-form" onSubmit={handleUpdate}>
                  <div>
                    <label htmlFor="upd-id">Select Product</label>
                    <div className="select-container">
                      <select id="upd-id" value={updId} onChange={e => fillUpdateForm(e.target.value)}>
                        <option value="">-- Select a product --</option>
                        {stockData.map(s => <option key={s.id} value={s.id}>{s.id} — {s.name}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="flex-row">
                    <div>
                      <label htmlFor="upd-name">Product Name</label>
                      <input type="text" id="upd-name" placeholder="Name" value={updName} onChange={e => setUpdName(e.target.value)} />
                    </div>
                    <div>
                      <label htmlFor="upd-qty">Quantity</label>
                      <input type="number" id="upd-qty" placeholder="Qty" min="0" value={updQty} onChange={e => setUpdQty(e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="upd-price">Price ($)</label>
                    <input type="number" id="upd-price" placeholder="Price" min="0" step="0.01" value={updPrice} onChange={e => setUpdPrice(e.target.value)} />
                  </div>
                  <button type="submit">✏️ Save Changes</button>
                </form>
              </>
            )}

            {/* DELETE */}
            {activePanel === 'delete' && (
              <>
                <div className="sp-header">
                  <h3>🗑️ Delete Stock</h3>
                  <button className="tiny-button border-button" onClick={() => setActivePanel(null)}>✕ Close</button>
                </div>
                <form className="sp-form" onSubmit={handleDelete}>
                  <div>
                    <label htmlFor="del-id">Select Product to Delete</label>
                    <div className="select-container">
                      <select id="del-id" value={delId} onChange={e => setDelId(e.target.value)}>
                        <option value="">-- Select a product --</option>
                        {stockData.map(s => <option key={s.id} value={s.id}>{s.id} — {s.name}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="delete-warning">
                    ⚠️ This action is permanent and cannot be undone. Please confirm before proceeding.
                  </div>
                  <button type="submit" className="danger-button">🗑️ Delete Stock Item</button>
                </form>
              </>
            )}
          </div>
        )}

        {/* STAT CARDS */}
        <h2 className="dash-section-title">📊 Overview</h2>
        <div className="card-container stat-cards">
          <div className="card stat-card blue"><div className="stat-icon">📦</div><h3>14</h3><p>Total Orders</p></div>
          <div className="card stat-card orange"><div className="stat-icon">❤️</div><h3>7</h3><p>Wishlist Items</p></div>
          <div className="card stat-card green"><div className="stat-icon">💰</div><h3>$4,280</h3><p>Total Spent</p></div>
          <div className="card stat-card gold"><div className="stat-icon">⭐</div><h3>Gold</h3><p>Membership Tier</p></div>
          <div className="card stat-card blue"><div className="stat-icon">🛒</div><h3>248</h3><p>Total Stock Items</p></div>
          <div className="card stat-card green"><div className="stat-icon">📈</div><h3>92%</h3><p>Stock Availability</p></div>
        </div>

        {/* CHARTS */}
        <h2 className="dash-section-title">📈 Stock Analytics</h2>
        <div className="charts-grid">
          <div className="chart-card">
            <h3>Stock by Category</h3>
            <p>Units available per product category</p>
            <div className="chart-wrap">
              <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true }, x: { grid: { display: false } } } }} />
            </div>
          </div>
          <div className="chart-card">
            <h3>Stock Distribution</h3>
            <p>Percentage share of each category</p>
            <div className="chart-wrap">
              <Doughnut data={doughnutData} options={{ responsive: true, cutout: '62%', plugins: { legend: { position: 'bottom', labels: { padding: 16, font: { size: 12 } } } } }} />
            </div>
          </div>
        </div>
        <div className="charts-grid single-chart">
          <div className="chart-card">
            <h3>Monthly Sales Trend — 2026</h3>
            <p>Total revenue generated each month</p>
            <div className="chart-wrap">
              <Line data={lineData} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: false, ticks: { callback: (v) => '$' + (Number(v)/1000).toFixed(0) + 'k' } }, x: { grid: { display: false } } } }} />
            </div>
          </div>
        </div>

        {/* RECENT ORDERS */}
        <h2 className="dash-section-title">🧾 Recent Orders</h2>
        <div className="table-container">
          <table className="orders-table">
            <thead>
              <tr><th>Order ID</th><th>Product</th><th>Category</th><th>Date</th><th>Amount</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr><td>#CM-10042</td><td>Intel Core i9-13900K</td><td>CPU</td><td>Apr 20, 2026</td><td>$579.00</td><td><span className="badge badge-green">Delivered</span></td><td><button className="tiny-button border-button">Track</button></td></tr>
              <tr><td>#CM-10038</td><td>NVIDIA RTX 4080 Super</td><td>GPU</td><td>Apr 15, 2026</td><td>$999.00</td><td><span className="badge badge-green">Delivered</span></td><td><button className="tiny-button border-button">Track</button></td></tr>
              <tr><td>#CM-10035</td><td>G.Skill Trident Z5 32GB</td><td>RAM</td><td>Apr 10, 2026</td><td>$189.00</td><td><span className="badge badge-yellow">Shipped</span></td><td><button className="tiny-button border-button">Track</button></td></tr>
              <tr><td>#CM-10029</td><td>Samsung 990 Pro 2TB</td><td>Storage</td><td>Apr 4, 2026</td><td>$229.00</td><td><span className="badge badge-yellow">Shipped</span></td><td><button className="tiny-button border-button">Track</button></td></tr>
              <tr><td>#CM-10021</td><td>ASUS ROG Maximus Z790</td><td>Motherboard</td><td>Mar 28, 2026</td><td>$599.00</td><td><span className="badge badge-red">Processing</span></td><td><button className="tiny-button border-button">Track</button></td></tr>
              <tr><td>#CM-10014</td><td>Corsair RM1000x PSU</td><td>PSU</td><td>Mar 20, 2026</td><td>$185.00</td><td><span className="badge badge-green">Delivered</span></td><td><button className="tiny-button border-button">Track</button></td></tr>
            </tbody>
          </table>
        </div>

        {/* QUICK LINKS */}
        <h2 className="dash-section-title">🔗 Quick Links</h2>
        <div className="quick-links-grid">
          <Link to="/products" className="quick-link-item">🖥️ All Products</Link>
          <Link to="/products?cat=cpu" className="quick-link-item">⚙️ CPUs</Link>
          <Link to="/products?cat=gpu" className="quick-link-item">🎮 GPUs</Link>
          <Link to="/products?cat=ram" className="quick-link-item">💾 RAM</Link>
          <Link to="/products?cat=storage" className="quick-link-item">💿 Storage</Link>
          <Link to="/products?cat=motherboard" className="quick-link-item">🔌 Motherboards</Link>
          <Link to="/products?cat=psu" className="quick-link-item">⚡ PSUs</Link>
          <Link to="/services" className="quick-link-item">🔧 Services</Link>
          <Link to="/contact" className="quick-link-item">📞 Contact</Link>
          <Link to="/login" className="quick-link-item">🔑 Login</Link>
          <Link to="/signup" className="quick-link-item">📝 Sign Up</Link>
        </div>

        {/* ACCOUNT SETTINGS */}
        <h2 className="dash-section-title settings-section">⚙️ Account Settings</h2>
        <div className="settings-box">
          <form onSubmit={handleSettingsSave}>
            <div>
              <label htmlFor="acc-name">Display Name</label>
              <input type="text" id="acc-name" defaultValue="John Doe" />
            </div>
            <div>
              <label htmlFor="acc-email">Email</label>
              <input type="email" id="acc-email" defaultValue="john.doe@example.com" />
            </div>
            <div>
              <label htmlFor="acc-newpass">New Password</label>
              <input type="password" id="acc-newpass" placeholder="Leave blank to keep current" />
            </div>
            <button type="submit">Save Changes</button>
          </form>
        </div>

      </div>

      <Footer />
    </>
  );
}

export default Dashboard;
