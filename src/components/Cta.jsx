import styles from './Cta.module.css';

export default function Cta() {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      'Hello, I need a repair. Please quote me.'
    );
    window.open(`https://wa.me/256703151558?text=${message}`, '_blank');
  };

  return (
    <section className={styles.cta} id="contact">
      <div className="container">
        <h2>Ready to fix your device?</h2>
        <p>
          Get a free estimate today — we'll have your phone or computer running like new.
        </p>
        <div className={styles.ctaButtons}>
          <a href="tel:0703151558" className={styles.phone}>
            <i className="fas fa-phone"></i> 0703 151 558
          </a>
          <button className={styles.whatsappBtn} onClick={handleWhatsApp}>
            <i className="fab fa-whatsapp"></i> WhatsApp
          </button>
        </div>
        <p className={styles.tagline}>
          <i className="fas fa-clock"></i> Your Technology Partner around the clock
        </p>
      </div>
    </section>
  );
}