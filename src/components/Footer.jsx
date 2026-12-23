export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>IEEE Student Branch — CEA</h4>
            <p>College of Engineering Adoor, Manakala PO, Adoor, Pathanamthitta, Kerala 691551</p>
            <p className="footer-email"><a href="mailto:admin@ieeesbcea.com">admin@ieeesbcea.com</a></p>
          </div>
          <div>
            <h4>Pages</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/execom">Execom</a></li>
              <li><a href="/events">Events</a></li>
              <li><a href="/achievements">Achievements</a></li>
            </ul>
          </div>
          <div>
            <h4>Elsewhere</h4>
            <ul>
              <li><a href="https://www.ieee.org" target="_blank" rel="noreferrer">IEEE.org ↗</a></li>
              <li><a href="https://ieeekerala.org" target="_blank" rel="noreferrer">IEEE Kerala Section ↗</a></li>
              <li><a href="https://ieeesbcea.com" target="_blank" rel="noreferrer">Legacy Site Archive ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 IEEE Student Branch, College of Engineering Adoor</span>
          <span>Built with React</span>
        </div>
      </div>
    </footer>
  );
}
