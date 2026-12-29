export default function App() {
  const categories = [
    { name: "Hotel", sub: "Hotels & Food", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400" },
    { name: "Kirana", sub: "Daily Needs", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400" },
    { name: "Dress", sub: "Fashion", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400" },
    { name: "Mobile", sub: "Phones & Accessories", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400" },
    { name: "Bakery", sub: "Fresh Bakes", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400" },
    { name: "Medicine", sub: "Health Care", img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400" },
  ];
  const shops = [
    { name: "Adda Biryani Hotel", type: "Hotel • Biryani • 1.2 km", price: "₹99 Starting Price", rating: "4.6", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800" },
    { name: "Fresh Kirana Store", type: "Kirana • Daily Needs • 0.8 km", price: "● Open Now", rating: "4.5", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800" },
    { name: "Trendy Dress Point", type: "Dress • Fashion • 1.5 km", price: "● Open Now", rating: "4.7", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800" },
  ];
  return (
    <div className="app">
      <header className="header">
        <div className="logo">ASK<span>ME</span><b>4U</b></div>
        <nav>
          <a className="active" href="#">Home</a>
          <a href="#shops">Shops</a>
          <a href="#categories">Categories</a>
          <a href="#">Offers</a>
          <a href="#">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="headBtns">
          <button className="login">Login</button>
          <button className="signup">Sign Up</button>
        </div>
      </header>
      <section className="hero">
        <div className="heroText">
          <h1>ASK<span>ME</span><b>4U</b></h1>
          <h2>Keliddu Ella Sigatte</h2>
          <h3>Swalpa Kelasa, <span>Ellarigu Anukula</span></h3>
          <p>Nimma oorina andaru angadigalu, hotels matthu services - okkade search nalli.</p>
          <div className="searchBox">
            <input placeholder="Enu beku? Search madi..." />
            <button>Search</button>
          </div>
          <div className="chips">
            <span>Popular:</span>
            <button>Biryani</button><button>Hotels</button>
            <button>Kirana</button><button>Mobile</button>
            <button>Medicine</button>
          </div>
          <div className="heroBtns">
            <a className="orderBtn" href="#shops">Order Madi →</a>
            <a className="sellerBtn" href="#contact">Seller Add Agi →</a>
          </div>
          <div className="points">
            <span>✔ Fast Delivery</span>
            <span>✔ Trusted Shops</span>
            <span>✔ Easy Payments</span>
          </div>
        </div>
        <div className="heroImg">
          <img src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=900" alt="Biryani" />
          <div className="badge badge1">🛵<b>Fast Delivery</b><small>30-45 mins</small></div>
          <div className="badge badge2">🏪<b>1000+ Shops</b><small>Nimma Hatti</small></div>
          <div className="badge badge3">📍<b>Near You</b><small>Shops Around</small></div>
        </div>
      </section>
      <section className="section" id="categories">
        <div className="secHead"><h2>Categories</h2><a href="#">View All ›</a></div>
        <div className="catGrid">
          {categories.map((c) => (
            <div className="cat" key={c.name}>
              <img src={c.img} alt={c.name} />
              <h3>{c.name}</h3><p>{c.sub}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section shopsSec" id="shops">
        <div className="secHead">
          <div><h2>Featured Shops</h2><p>Ee dinada special offers</p></div>
          <a href="#">View All Shops ›</a>
        </div>
        <div className="shopGrid">
          {shops.map((s) => (
            <div className="shop" key={s.name}>
              <img src={s.img} alt={s.name} />
              <div className="shopBody">
                <div className="shopTop"><h3>{s.name}</h3><span>★★★★★ {s.rating}</span></div>
                <p>{s.type}</p>
                <div className="shopBottom"><b>{s.price}</b><button>Order →</button></div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <footer id="contact">
        <h2>ASKME4U</h2>
        <p>Keliddu Ella Sigatte</p>
        <p>© 2026 ASKME4U</p>
      </footer>
    </div>
  );
}
