import React, { useState } from 'react';
import './Navbar.css';
import logo from '/src/assets/Polaris_Logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <img src={logo} alt="Polaris logo" className="logo" />

        <ul className="nav-links">
          <li><a href="/about">about</a></li>
          <li><a href="/members">members</a></li>
          <li><a href="/portfolio">portfolio</a></li>
          <li><a href="/contact" className="contact-btn">contact</a></li>
        </ul>

        <button className="hamburger" onClick={() => setIsOpen(true)}>☰</button>
      </nav>

      {/* Slide-out mobile menu */}
      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={() => setIsOpen(false)}>✕</button>
        <ul>
          <li><a href="/about" onClick={() => setIsOpen(false)}>about</a></li>
          <li><a href="/members" onClick={() => setIsOpen(false)}>members</a></li>
          <li><a href="/portfolio" onClick={() => setIsOpen(false)}>portfolio</a></li>
          <li><a href="/contact" className="contact-btn" onClick={() => setIsOpen(false)}>contact</a></li>
        </ul>
      </div>
    </>
  );
}
