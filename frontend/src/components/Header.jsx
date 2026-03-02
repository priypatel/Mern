import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./header.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo">
        <Link to="/">MyApp</Link>
      </div>

      <button className="menu-btn" onClick={() => setOpen(!open)}>
        ☰
      </button>

      <nav className={`nav ${open ? "open" : ""}`}>
        <NavLink to="/" onClick={() => setOpen(false)}>
          Home
        </NavLink>
        <NavLink to="/about" onClick={() => setOpen(false)}>
          About
        </NavLink>
        <NavLink to="/contact" onClick={() => setOpen(false)}>
          Contact
        </NavLink>
      </nav>
    </header>
  );
}
