import styles from './Location.module.css';

export default function Location() {
  return (
    <section className={styles.location} id="location">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.info}>
            <span className="section-tag">Visit Us</span>
            <h2 className="section-title">Our Location</h2>
            <p className="section-sub" style={{ marginBottom: 28 }}>
              We're conveniently located in the heart of Kampala. Drop by or give us a call.
            </p>
            <div className={styles.address}>
              <i className="fas fa-location-dot"></i>
              <div>
                <h4>Makerere, Kampala</h4>
                <p>Opposite Makerere University Main Gate</p>
              </div>
            </div>
          </div>
          <div className={styles.map}>
            <i className="fas fa-map-location-dot"></i>
            <p>
              <i
                className="fas fa-location-dot"
                style={{ color: 'var(--apple-red)', opacity: 1 }}
              ></i>{' '}
              Makerere, Kampala
            </p>
            <span>📍 Open Mon – Sat, 8 AM – 8 PM</span>
          </div>
        </div>
      </div>
    </section>
  );
}