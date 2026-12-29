export default function App() {
  const services = [
    "🏠 Home Services",
    "🔧 Repair & Maintenance",
    "💻 Digital Services",
    "📄 Documents & Forms",
    "🚗 Travel Help",
    "🛒 Shopping Help",
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="logo">ASKME<span>4U</span></div>
        <a className="callBtn" href="#contact">Contact</a>
      </header>

      <main>
        <section className="hero">
          <p className="tag">Keliddu Ella Sigatte</p>
          <h1>Yen beku? Kelidre saku.</h1>
          <p className="sub">
            Home services, repairs, documents, digital work — ella ondu kade.
          </p>
          <div className="searchBox">
            <input placeholder="Yen beku anta type madi..." />
            <button>Search</button>
          </div>
        </section>

        <section className="section">
          <h2>Services</h2>
          <div className="grid">
            {services.map((s) => (
              <div className="card" key={s}>{s}</div>
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <h2>Contact Madi</h2>
          <p>Nimma kelasa helidre, naavu help madthivi.</p>
          <a className="whatsapp" href="#">WhatsApp Madi</a>
        </section>
      </main>

      <footer>© 2026 ASKME4U</footer>
    </div>
  );
}
