import { Link, NavLink } from 'react-router-dom';

export function Brand() {
  return (
    <Link to="/" className="brand">
      <span className="brand-mark" aria-hidden="true" />
      Rạp Việt
    </Link>
  );
}

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container navbar">
        <Brand />
        <nav className="main-nav" aria-label="Điều hướng chính">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : undefined}>
            Trang chủ
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
