import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3 className="footer-logo">Collabix</h3>
        <p className="footer-tagline">Connecting the dots of the startup world.</p>

        <div className="footer-links">
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Careers</a>
          <a href="#">Privacy Policy</a>
        </div>

        <p className="footer-copy">&copy; {new Date().getFullYear()} Collabix. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;