import styles from './FloatingTikTok.module.css';

export default function FloatingTikTok() {
  return (
    <a
      href="https://www.tiktok.com/@perfectrepairs.com"
      target="_blank"
      rel="noopener noreferrer"
      className={styles.floatingBtn}
      aria-label="Follow us on TikTok"
      title="Follow us on TikTok"
    >
      <i className="fab fa-tiktok"></i>
    </a>
  );
}