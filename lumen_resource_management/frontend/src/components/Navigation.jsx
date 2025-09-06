import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Navigation = () => {
  const location = useLocation()
  const { user, isAdmin, logout, isAuthenticated } = useAuth()

  const isActive = (path) => {
    return location.pathname === path
  }

  const handleLogout = () => {
    logout()
  }

  return (
    <nav className="nav">
      <div className="container">
        <div className="nav-container">
          <Link to="/" className="nav-brand">
            Lumen Resource Management
          </Link>
          
          {isAuthenticated ? (
            <ul className="nav-links">
              <li>
                <Link to="/" className={isActive('/') ? 'active' : ''}>
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/devices" className={isActive('/devices') ? 'active' : ''}>
                  Devices
                </Link>
              </li>
              <li>
                <Link to="/utilization" className={isActive('/utilization') ? 'active' : ''}>
                  Utilization
                </Link>
              </li>
              <li>
                <Link to="/alerts" className={isActive('/alerts') ? 'active' : ''}>
                  Alerts
                </Link>
              </li>
              {isAdmin && (
                <li>
                  <Link to="/admin" className={isActive('/admin') ? 'active' : ''}>
                    Admin
                  </Link>
                </li>
              )}
              <li className="nav-user">
                <span className="user-info">
                  {user?.full_name || user?.username} ({user?.role})
                </span>
                <button onClick={handleLogout} className="btn-logout">
                  Logout
                </button>
              </li>
            </ul>
          ) : (
            <ul className="nav-links">
              <li>
                <Link to="/login" className={isActive('/login') ? 'active' : ''}>
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className={isActive('/register') ? 'active' : ''}>
                  Register
                </Link>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navigation