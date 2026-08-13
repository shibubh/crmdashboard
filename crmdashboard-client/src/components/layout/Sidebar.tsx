import { Link, useLocation } from 'react-router-dom'
import { navItems } from '../../lib/utils'

export function Sidebar() {
  const location = useLocation()

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-icon">💼</span>
        <span className="brand-text">CRM Shibu</span>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-text">{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="user-pill">
          <span className="user-avatar">S</span>
          <div>
            <p className="user-name">Shibu</p>
            <p className="user-role">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
