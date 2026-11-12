import { replacementServices, maintenanceServices } from '../data/services';
import ServiceCard from './ServiceCard';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section className={styles.services} id="services">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">What We Do</span>
          <h2 className="section-title">Premium Repair <br /> Services</h2>
          <p className="section-sub mx-auto">
            From hardware replacements to software tune‑ups — we handle it all with care and precision.
          </p>
        </div>
        <div className={styles.category}>
          <div className={styles.catTitle}>
            <i className="fas fa-screwdriver-wrench"></i> Replacement Services
          </div>
          <div className={styles.divider}></div>
          <div className={styles.grid}>
            {replacementServices.map((s, i) => (
              <ServiceCard key={i} {...s} />
            ))}
          </div>
        </div>
        <div className={styles.category}>
          <div className={styles.catTitle}>
            <i className="fas fa-gears"></i> Maintenance Services
          </div>
          <div className={styles.divider}></div>
          <div className={styles.grid}>
            {maintenanceServices.map((s, i) => (
              <ServiceCard key={i} {...s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}