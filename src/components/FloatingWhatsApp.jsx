import styles from './FloatingWhatsApp.module.css';

export default function FloatingWhatsApp() {
  const handleClick = () => {
    const message = encodeURIComponent(
      'Hello, I need a repair service. Please help me.'
    );
    window.open(`https://wa.me/256703151558?text=${message}`, '_blank');
  };

  return (
    <button
      className={styles.floatingBtn}
      onClick={handleClick}
      aria-label="Chat on WhatsApp"
    >
      <i className="fab fa-whatsapp"></i>
    </button>
  );
}