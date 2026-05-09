import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';
import { showToast } from '../../utils/toast';

interface Product {
  id: string;
  name: string;
  spec: string;
  price: number;
  cat: string;
  brand: string;
  img: string;
}

const ALL_PRODUCTS: Product[] = [
  { id: 'cpu-i9-13900k', name: 'Intel Core i9-13900K', spec: '24 Cores · 5.8GHz Boost · LGA1700', price: 579,  cat: 'cpu',         brand: 'Intel',   img: '/images/img1.png' },
  { id: 'cpu-r9-7950x',  name: 'AMD Ryzen 9 7950X',   spec: '16 Cores · 5.7GHz Boost · AM5',   price: 549,  cat: 'cpu',         brand: 'AMD',     img: '/images/img2.png' },
  { id: 'cpu-i5-13600k', name: 'Intel Core i5-13600K', spec: '14 Cores · 5.1GHz Boost · LGA1700', price: 279, cat: 'cpu',        brand: 'Intel',   img: '/images/img3.png' },
  { id: 'gpu-rtx4090',   name: 'NVIDIA RTX 4090',      spec: '24GB GDDR6X · 2.52GHz · PCIe 4.0', price: 1599, cat: 'gpu',        brand: 'NVIDIA',  img: '/images/img4.png' },
  { id: 'gpu-rtx4080s',  name: 'NVIDIA RTX 4080 Super',spec: '16GB GDDR6X · 2.55GHz · PCIe 4.0', price: 999,  cat: 'gpu',       brand: 'NVIDIA',  img: '/images/img5.png' },
  { id: 'gpu-rx7900xtx', name: 'AMD Radeon RX 7900 XTX',spec: '24GB GDDR6 · 2.5GHz · PCIe 4.0',  price: 699,  cat: 'gpu',       brand: 'AMD',     img: '/images/img6.png' },
  { id: 'ram-tridentz5', name: 'G.Skill Trident Z5 32GB', spec: 'DDR5-6000 · CL36 · 2×16GB Kit', price: 189, cat: 'ram',        brand: 'G.Skill', img: '/images/img4.png' },
  { id: 'ram-vengeance', name: 'Corsair Vengeance 64GB',  spec: 'DDR5-5200 · CL38 · 2×32GB Kit', price: 129, cat: 'ram',        brand: 'Corsair', img: '/images/img3.png' },
  { id: 'ssd-990pro',    name: 'Samsung 990 Pro 2TB',     spec: 'NVMe PCIe 4.0 · 7,450 MB/s Read', price: 229, cat: 'storage',  brand: 'Samsung', img: '/images/img6.png' },
  { id: 'ssd-870evo',    name: 'Samsung 870 EVO 1TB',     spec: 'SATA SSD · 560 MB/s Read · 2.5"', price: 119, cat: 'storage',  brand: 'Samsung', img: '/images/img2.png' },
  { id: 'mb-rogz790',    name: 'ASUS ROG Maximus Z790',   spec: 'ATX · LGA1700 · DDR5 · Wi-Fi 6E', price: 599, cat: 'motherboard', brand: 'ASUS', img: '/images/img1.png' },
  { id: 'psu-rm1000x',   name: 'Corsair RM1000x 1000W',  spec: '80+ Gold · Fully Modular · ATX',   price: 185, cat: 'psu',      brand: 'Corsair', img: '/images/img5.png' },
];

function addToCart(id: string, name: string, price: number) {
  const cart = JSON.parse(localStorage.getItem('cm_cart') || '[]');
  const existing = cart.find((i: { id: string }) => i.id === id);
  if (existing) { existing.qty += 1; } else { cart.push({ id, name, price, qty: 1 }); }
  localStorage.setItem('cm_cart', JSON.stringify(cart));
  showToast(`${name} added to cart!`);
}

function Products() {
  const [searchParams] = useSearchParams();
  const [filterCat,   setFilterCat]   = useState('all');
  const [filterBrand, setFilterBrand] = useState('all');
  const [filterPrice, setFilterPrice] = useState(1600);

  useEffect(() => {
    const cat = searchParams.get('cat');
    if (cat) setFilterCat(cat);
  }, [searchParams]);

  const visible = ALL_PRODUCTS.filter(p => {
    const matchCat   = filterCat   === 'all' || p.cat   === filterCat;
    const matchBrand = filterBrand === 'all' || p.brand === filterBrand;
    const matchPrice = p.price <= filterPrice;
    return matchCat && matchBrand && matchPrice;
  });

  function resetFilters() {
    setFilterCat('all');
    setFilterBrand('all');
    setFilterPrice(1600);
  }

  return (
    <>
      <Navbar />

      <div className="page">
        <h1>All Products</h1>
        <p>Browse our full range of premium computer components</p>

        {/* FILTER BAR */}
        <div className="filter-bar">
          <div>
            <label htmlFor="filter-cat">Category</label>
            <div className="select-container">
              <select id="filter-cat" value={filterCat} onChange={e => setFilterCat(e.target.value)}>
                <option value="all">All Categories</option>
                <option value="cpu">CPU</option>
                <option value="gpu">GPU</option>
                <option value="ram">RAM</option>
                <option value="storage">Storage</option>
                <option value="motherboard">Motherboard</option>
                <option value="psu">PSU</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="filter-brand">Brand</label>
            <div className="select-container">
              <select id="filter-brand" value={filterBrand} onChange={e => setFilterBrand(e.target.value)}>
                <option value="all">All Brands</option>
                <option value="Intel">Intel</option>
                <option value="AMD">AMD</option>
                <option value="NVIDIA">NVIDIA</option>
                <option value="Samsung">Samsung</option>
                <option value="Corsair">Corsair</option>
                <option value="ASUS">ASUS</option>
                <option value="G.Skill">G.Skill</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="filter-price">Max Price: ${filterPrice}</label>
            <input type="range" id="filter-price" min="50" max="1600" step="50"
              value={filterPrice} onChange={e => setFilterPrice(Number(e.target.value))} />
          </div>
          <div className="filter-actions">
            <button className="sm-button border-button" onClick={resetFilters}>Reset</button>
          </div>
        </div>
        <p id="result-count">Showing {visible.length} product{visible.length !== 1 ? 's' : ''}</p>

        {/* PRODUCT GRID */}
        <div className="card-container" id="product-grid">
          {visible.map(p => (
            <div key={p.id} className="card product-card">
              <div className="product-icon">
                <img src={p.img} alt={p.name} />
              </div>
              <h3>{p.name}</h3>
              <p className="product-spec">{p.spec}</p>
              <p className="product-price">${p.price.toFixed(2)}</p>
              <div className="product-actions">
                <button className="tiny-button" onClick={() => addToCart(p.id, p.name, p.price)}>Add</button>
                <Link to="/dashboard"><button className="tiny-button border-button">View</button></Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Products;
