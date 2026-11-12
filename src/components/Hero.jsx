import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.content}>
          <span className="section-tag">
            <i className="fas fa-bolt"></i> Computers & Mobile
          </span>
          <h1>
            Expert <span className={styles.highlight}>Computer & Mobile</span>
            <br />Repairs
          </h1>
          <p>
            Fast, reliable, and affordable repairs for laptops, desktops, and all
            major phone brands. Your trusted partner around the clock.
          </p>
          <div className={styles.buttons}>
            <a href="#contact" className={styles.btnPrimary}>
              <i className="fas fa-phone"></i> Get a Free Quote
            </a>
            <a href="#services" className={styles.btnSecondary}>
              <i className="fas fa-chevron-right"></i> Our Services
            </a>
          </div>
        </div>
        <div className={styles.visual}>
          <div className={styles.phoneFrame}>
            <div className={styles.notch}></div>
            <div className={styles.screen}>
              <div className={styles.glow}></div>
              <i className="fas fa-shield-halved"></i>
              <h3>COMPUTER<br />LOOKOUT</h3>
              <p>Your repair partner, always ready.</p>
            </div>
            <div className={styles.badge} style={{ top: '6%', right: '-12%' }}>
              <i className="fas fa-star"></i> 4.9 ★ (1.2k)
            </div>
            <div className={styles.badge} style={{ bottom: '22%', left: '-10%' }}>
              <i className="fas fa-clock"></i> 30‑min repair
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}