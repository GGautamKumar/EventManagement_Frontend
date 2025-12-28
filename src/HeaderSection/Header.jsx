import { useState } from "react";
import { Link } from "react-router-dom";
import './Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="header">
      <div className="nav-container">
        <div className="logo">
          <Link to="/">🎉 Event Organiser</Link>
        </div>

        {/* Hamburger Menu for Mobile */}
        <div className={`hamburger ${menuOpen ? "open" : ""}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <nav className={`nav-bar ${menuOpen ? "open" : ""}`}>
          <ul className="nav-list">
            <li>
              <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            </li>
            <li>
              <Link to="/events" onClick={() => setMenuOpen(false)}>Schedules</Link>
            </li>
            <li>
              <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
            </li>
            <li>
              <Link to="/create-event" onClick={() => setMenuOpen(false)}>Organise Your Event</Link>
            </li>
            <li>
              <Link to="/email-verification" onClick={() => setMenuOpen(false)}>Login</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
