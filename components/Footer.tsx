import { Logo } from "./Nav";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <Logo tone="light" full className="logo--footer" />
            <p className="footer__blurb">
              Event design, décor and rentals for weddings, quinceañeras and every celebration
              in between. Merced, California, since 2005.
            </p>
          </div>
          <div>
            <h3>Design</h3>
            <ul>
              <li><a href="#services">Weddings</a></li>
              <li><a href="#services">Quinceañeras</a></li>
              <li><a href="#services">Celebrations</a></li>
              <li><a href="#services">Corporate &amp; University</a></li>
            </ul>
          </div>
          <div>
            <h3>Rent &amp; Shop</h3>
            <ul>
              <li><a href="#rentals">Tables &amp; Chairs</a></li>
              <li><a href="#rentals">Tents &amp; Heaters</a></li>
              <li><a href="#shop">Centerpieces</a></li>
              <li><a href="#shop">Piñatas</a></li>
            </ul>
          </div>
          <div>
            <h3>Visit</h3>
            <ul>
              <li>Merced, California</li>
              <li>Central Valley &amp; beyond</li>
              <li><a href="#contact">Send an inquiry</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__big" aria-hidden="true">Every detail.</div>

        <div className="footer__bottom">
          <span>© {year} Piccolinas Party Decoration &amp; Rental</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
