import { Brand } from './Navbar';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <Brand />
        <span>Đồ án Lập trình Web</span>
      </div>
    </footer>
  );
}
