import { useId, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import styles from './Navbar.module.css';

export function Brand({ onClick } = {}) {
  return (
    <Link to="/" className="brand" onClick={onClick}>
      <span className="brand-mark" aria-hidden="true" />
      Rạp Việt
    </Link>
  );
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const navigationId = useId();

  function closeMenu() {
    if (!menuOpen) return;
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  function handleKeyDown(event) {
    if (event.key !== 'Escape' || !menuOpen) return;
    event.preventDefault();
    closeMenu();
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <div className={`container ${styles.bar}`}>
        <Brand onClick={closeMenu} />
        <button
          type="button"
          className={`${styles.control} ${styles.themeButton}`}
          aria-pressed={theme === 'dark'}
          onClick={toggleTheme}
          aria-label="Giao diện tối"
        >
          <span className={styles.themeIcon} aria-hidden="true" />
          <span className={styles.themeText}>Giao diện tối</span>
        </button>
        <button
          ref={menuButton}
          type="button"
          className={`${styles.control} ${styles.menuButton}`}
          aria-controls={navigationId}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.menuIcon} aria-hidden="true" />
        </button>
        <nav
          id={navigationId}
          className={`main-nav ${styles.nav}`}
          aria-label="Điều hướng chính"
          data-open={menuOpen}
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) => isActive ? 'active' : undefined}
            onClick={closeMenu}
          >
            Trang chủ
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
