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
            <iframe
              title="Our Location on Google Maps"
              src="https://www.google.com/maps?q=Makerere+University+Main+Gate,+Kampala&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '16px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}