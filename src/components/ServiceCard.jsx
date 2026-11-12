import styles from './ServiceCard.module.css';

export default function ServiceCard({ icon, label, desc }) {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello, I'm interested in "${label}" repair. Please quote me.`
    );
    window.open(`https://wa.me/256703151558?text=${message}`, '_blank');
  };

  return (
    <div className={styles.card}>
      <div className={styles.icon}>
        <i className={`fas ${icon}`}></i>
      </div>
      <div className={styles.info}>
        <h4>{label}</h4>
        <p>{desc}</p>
      </div>
      <button className={styles.orderBtn} onClick={handleWhatsApp}>
        Request repair
      </button>
    </div>
  );
}