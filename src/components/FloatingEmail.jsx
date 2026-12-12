import styles from './FloatingEmail.module.css';

export default function FloatingEmail() {
  const handleClick = () => {
    const to = 'fonelookout@gmail.com'; 
    const subject = encodeURIComponent('Repair Service Request');
    const body = encodeURIComponent(
      'Hello,\n\nI need a repair service. Please help me.\n\nMy name: \nPhone: \nDevice/Issue: \n\nThank you.'
    );
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`,
      '_blank'
    );
  };

  return (
    <button
      className={styles.floatingBtn}
      onClick={handleClick}
      aria-label="Email Us"
      title="Email Us"
    >
      <i className="fas fa-envelope"></i>
    </button>
  );
}