import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  ['/', '⌂', 'Dashboard'],
  ['/add-reading', '✚', 'Add Reading'],
  ['/readings', '▤', 'Readings'],
  ['/reports', '▥', 'Reports'],
];

export default function Layout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  function signout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-drop">♦</span>
          <span>Sweety</span>
        </div>

        <nav>
          {links.map(([to, icon, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              <span className="nav-icon">{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>

        <button className="logout" onClick={signout}>
          <span>⇥</span>
          Logout
        </button>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <span className="mobile-brand">💧 Sweety</span>
          <strong>Hello, {user?.name?.split(' ')[0] || 'there'}! 👋</strong>
          <div className="avatar">
            {(user?.name || 'S').charAt(0).toUpperCase()}
          </div>
        </header>

        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}