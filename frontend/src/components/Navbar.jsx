import React, { useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Briefcase, 
  LayoutDashboard, 
  User, 
  Code, 
  Sliders, 
  FileCode, 
  LogOut, 
  LogIn, 
  UserPlus,
  Eye,
  Sparkles,
  Mail,
  Award,
  Building2
} from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const adminRoutes = ['/dashboard', '/profile', '/projects', '/skills', '/experience', '/clients', '/messages', '/create-snippet', '/edit-snippet', '/visual-builder'];
  const isAdminRoute = user && adminRoutes.some(route => location.pathname.startsWith(route));

  // Determine if we are on a public portfolio page (e.g. /corporate or /preyansh)
  const isPublicPortfolio = !['/login', '/register', '/snippets'].some(
    r => location.pathname.startsWith(r)
  ) && location.pathname !== '/' && !isAdminRoute;

  // Dynamically inject/remove a body margin offset class when Sidenav is active
  useEffect(() => {
    if (isAdminRoute) {
      document.body.classList.add('has-sidenav');
    } else {
      document.body.classList.remove('has-sidenav');
    }
    return () => {
      document.body.classList.remove('has-sidenav');
    };
  }, [isAdminRoute]);

  // Hide the global navigation bar completely on a user's public portfolio page
  if (isPublicPortfolio) {
    return null;
  }

  // ----------------------------------------------------
  // CASE A: Render the Magnificent Left-Aligned Sidenav
  // ----------------------------------------------------
  if (isAdminRoute) {
    return (
      <aside className="sidenav">
        {/* Sidenav Header (Branding) */}
        <div className="sidenav-header">
          <Link to="/" className="sidenav-brand">
            <Briefcase size={24} />
            <span className="gradient-text">CodeFolio</span>
          </Link>
        </div>

        {/* Sidenav Main Navigation Links */}
        <div className="sidenav-menu-container">
          <span className="sidenav-menu-label">Workspace</span>
          <nav className="sidenav-nav">
            <NavLink to="/dashboard" className={({ isActive }) => `sidenav-link ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/profile" className={({ isActive }) => `sidenav-link ${isActive ? 'active' : ''}`}>
              <User size={18} />
              <span>Profile</span>
            </NavLink>
            <NavLink to="/projects" className={({ isActive }) => `sidenav-link ${isActive ? 'active' : ''}`}>
              <Code size={18} />
              <span>Projects </span>
            </NavLink>
            <NavLink to="/skills" className={({ isActive }) => `sidenav-link ${isActive ? 'active' : ''}`}>
              <Sliders size={18} />
              <span>Services / Skills</span>
            </NavLink>
            <NavLink to="/experience" className={({ isActive }) => `sidenav-link ${isActive ? 'active' : ''}`}>
              <Award size={18} />
              <span>Experience</span>
            </NavLink>
            <NavLink to="/clients" className={({ isActive }) => `sidenav-link ${isActive ? 'active' : ''}`}>
              <Building2 size={18} />
              <span>Clients</span>
            </NavLink>
            <NavLink to="/messages" className={({ isActive }) => `sidenav-link ${isActive ? 'active' : ''}`}>
              <Mail size={18} />
              <span>Inbox Messages</span>
            </NavLink>
          </nav>

          <span className="sidenav-menu-label" style={{ marginTop: '24px' }}>Actions</span>
          <nav className="sidenav-nav">
            {/* Create Portfolio visual editor link */}
            <NavLink 
              to="/visual-builder" 
              className={({ isActive }) => `sidenav-link ${isActive ? 'active' : ''}`}
              style={({ isActive }) => ({
                background: isActive 
                  ? 'linear-gradient(135deg, rgba(201, 168, 76, 0.25) 0%, rgba(251, 191, 36, 0.08) 100%)' 
                  : 'linear-gradient(135deg, rgba(201, 168, 76, 0.12) 0%, rgba(251, 191, 36, 0.03) 100%)',
                border: '1px solid rgba(201, 168, 76, 0.3)',
                color: '#C9A84C',
                margin: '4px 0',
                borderRadius: '10px'
              })}
            >
              <Sparkles size={18} style={{ color: '#C9A84C' }} />
              <span style={{ fontWeight: 800 }}>Create Portfolio</span>
            </NavLink>

            {/* Direct launch to portfolio */}
            <a 
              href={`/${user.username || 'corporate'}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="sidenav-link launch-btn"
            >
              <Eye size={18} />
              <span>Launch Site</span>
            </a>
          </nav>
        </div>

        {/* Sidenav User Account Card Footer */}
        <div className="sidenav-footer">
          <div className="sidenav-user-card">
            <div className="sidenav-avatar">
              {getInitials(user.name)}
            </div>
            <div className="sidenav-user-info">
              <span className="sidenav-username" title={user.name}>{user.name}</span>
              <span className="sidenav-role">Consultant</span>
            </div>
          </div>
          <button onClick={handleLogout} className="sidenav-logout-btn" title="Logout Account">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    );
  }

  // ----------------------------------------------------
  // CASE B: Render standard Premium Top Navbar (Public Pages)
  // ----------------------------------------------------
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          <Briefcase size={28} />
          <span className="gradient-text">CodeFolio</span>
        </Link>

        <ul className="navbar-menu">
          <li className="navbar-item">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Explore
            </NavLink>
          </li>
          {user && (
            <>
              <li className="navbar-item">
                <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Dashboard
                </NavLink>
              </li>
              <li className="navbar-item">
                <NavLink to="/visual-builder" className={({ isActive }) => (isActive ? 'active' : '')} style={{ color: '#C9A84C', fontWeight: 800 }}>
                  Visual Builder ✨
                </NavLink>
              </li>
              <li className="navbar-item">
                <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Edit Profile
                </NavLink>
              </li>
              <li className="navbar-item">
                <NavLink to="/projects" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Projects CMS
                </NavLink>
              </li>
              <li className="navbar-item">
                <NavLink to="/skills" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Services / Skills
                </NavLink>
              </li>
              <li className="navbar-item">
                <NavLink to="/messages" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Inbox Messages
                </NavLink>
              </li>
              <li className="navbar-item">
                <NavLink to="/create-snippet" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Create Snippet
                </NavLink>
              </li>
            </>
          )}
        </ul>

        <div className="navbar-auth">
          {user ? (
            <>
              <div className="navbar-user-badge">
                <div className="navbar-avatar">
                  {getInitials(user.name)}
                </div>
                <span>{user.name}</span>
              </div>
              <button onClick={handleLogout} className="navbar-btn-logout">
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '14px' }}>
                <LogIn size={15} />
                <span>Sign In</span>
              </Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>
                <UserPlus size={15} />
                <span>Register</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
