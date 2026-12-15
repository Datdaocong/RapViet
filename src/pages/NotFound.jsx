import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <section className={'container page ' + styles.content} aria-labelledby="not-found-title">
      <h1 id="not-found-title">Không tìm thấy trang</h1>
      <p className="muted">Hãy kiểm tra địa chỉ hoặc quay về trang chủ để xem danh sách phim.</p>
      <Link to="/" className="button button--primary">Về trang chủ</Link>
    </section>
  );
}
