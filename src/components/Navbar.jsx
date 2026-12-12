import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Close mobile menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <nav className={styles.navbar}>
      <div className="container">
        <a href="#" className={styles.brand} onClick={closeMenu}>
          <i className="fas fa-phone-alt"></i>
          <span>COMPUTER</span>LOOKOUT
        </a>

        <button
          className={`${styles.toggle} ${open ? styles.toggleOpen : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="main-menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul
          id="main-menu"
          className={`${styles.links} ${open ? styles.open : ''}`}
        >
          <li>
            <a href="#services" onClick={closeMenu}>Services</a>
          </li>
          <li>
            <a href="#location" onClick={closeMenu}>Location</a>
          </li>
          <li>
            <a
              href="tel:+256703151558"
              className={styles.cta}
              onClick={closeMenu}
              aria-label="Call us now"
            >
              <i className="fas fa-phone"></i> Call Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}