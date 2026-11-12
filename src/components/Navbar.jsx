import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className={styles.navbar}>
      <div className="container">
        <a href="#" className={styles.brand}>
          <i className="fas fa-phone-alt"></i>
          <span>COMPUTER</span>LOOKOUT
        </a>
        <button className={styles.toggle} onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
        <ul className={`${styles.links} ${open ? styles.open : ''}`}>
          <li><a href="#services">Services</a></li>
          <li><a href="#location">Location</a></li>
          <li><a href="#contact" className={styles.cta}><i className="fas fa-phone"></i> Call Now</a></li>
        </ul>
      </div>
    </nav>
  );
}