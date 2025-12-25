import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <h3>🎉 Event Organiser</h3>
          <p>© 2025 Event Organiser. All Rights Reserved.</p>
        </div>
        <div className="footer-right">
          <ul className="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/events">Events</a></li>
            <li><a href="/about">About</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
