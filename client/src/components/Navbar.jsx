import { useState, useEffect, useContext, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { SidebarContext } from '../context/SidebarContext';
import { Menu, Home, LayoutDashboard, Award, LogOut, LogIn, UserPlus } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { toggleSidebar, hasSidebar } = useContext(SidebarContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const popoverRef = useRef(null);

  // Auto-close popover on route change
  useEffect(() => {
    setUserMenuOpen(false);
  }, [location.pathname]);

  // Handle ESC key and clicking outside popover
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setUserMenuOpen(false);
    };

    const handleClickOutside = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };

    if (userMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [userMenuOpen]);

  const handleLogout = () => {
    setUserMenuOpen(false);
    logout();
    navigate('/login');
  };

  // Helper to get certificate path per role
  const getCertificatePath = () => {
    if (user?.role === 'student') return '/student/certificate-status';
    if (user?.role === 'teacher') return '/teacher/student-certificates';
    if (user?.role === 'manager') return '/manager/student-certificates';
    if (user?.role === 'admin') return '/admin/certificates';
    return '/certificate-verification';
  };

  // Role label helper
  const getRoleLabel = () => {
    if (!user?.role) return '';
    return user.role.charAt(0).toUpperCase() + user.role.slice(1);
  };

  const userInitial = (user?.name ? user.name.charAt(0) : 'U').toUpperCase();

  return (
    <header className="site-header">
      {/* ===================================================
          DESKTOP NAVBAR (Visible on desktop > 768px)
          Exact original styling & layout preserved!
          =================================================== */}
      <div className="desktop-header-content">
        <div className="header-title">
          InternTrack - Internship Tracking System
        </div>
        <nav className="nav-bar">
          {/* Home */}
          <Link to="/">
            <button>Home</button>
          </Link>

          {/* Student */}
          {user?.role === 'student' && (
            <>
              <Link to="/student/dashboard">
                <button>Student</button>
              </Link>
              <Link to="/student/certificate-status">
                <button>Certificate Status</button>
              </Link>
            </>
          )}

          {/* Teacher */}
          {user?.role === 'teacher' && (
            <>
              <Link to="/teacher/dashboard">
                <button>Teacher</button>
              </Link>
              <Link to="/teacher/student-certificates">
                <button>Certificates</button>
              </Link>
            </>
          )}

          {/* Manager */}
          {user?.role === 'manager' && (
            <>
              <Link to="/manager/dashboard">
                <button>Manager</button>
              </Link>
              <Link to="/manager/student-certificates">
                <button>Certificates</button>
              </Link>
            </>
          )}

          {/* Admin */}
          {user?.role === 'admin' && (
            <>
              <Link to="/admin/dashboard">
                <button>Admin</button>
              </Link>
            </>
          )}

          {/* Auth buttons */}
          {user ? (
            <button
              className="btn-logout"
              onClick={handleLogout}
            >
              Logout ({user.name})
            </button>
          ) : (
            <>
              <Link to="/login">
                <button>Login</button>
              </Link>
              <Link to="/register">
                <button>Register</button>
              </Link>
            </>
          )}
        </nav>
      </div>

      {/* ===================================================
          UNIFIED MOBILE NAVBAR (Visible on mobile <= 768px ONLY)
          Single unified top bar matching user reference image
          =================================================== */}
      <div className="mobile-header-content" ref={popoverRef}>
        <div className="mobile-header-bar">
          <div className="mobile-header-left">
            {/* Left ☰ button toggles role sidebar drawer */}
            {hasSidebar && (
              <button
                type="button"
                className="mobile-sidebar-toggle-btn"
                onClick={toggleSidebar}
                aria-label="Toggle navigation drawer"
              >
                <Menu size={22} />
              </button>
            )}

            <Link to="/" className="mobile-header-brand">
              <span className="mobile-brand-name">InternTrack</span>
            </Link>
          </div>

          <div className="mobile-header-right">
            {user ? (
              <>
                {/* Role Pill Badge */}
                <span className="mobile-role-pill">
                  {user.role.toUpperCase()}
                </span>

                {/* Circular Initial Avatar */}
                <button
                  type="button"
                  className={`mobile-avatar-btn ${userMenuOpen ? 'active' : ''}`}
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  aria-label="User profile menu"
                  aria-expanded={userMenuOpen}
                >
                  <span className="mobile-avatar-initial">{userInitial}</span>
                </button>
              </>
            ) : (
              <div className="mobile-guest-links">
                <Link to="/login" className="mobile-guest-login-btn">
                  Login
                </Link>
                <Link to="/register" className="mobile-guest-register-btn">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* User Profile Popover Card (Matches user reference image) */}
        {user && userMenuOpen && (
          <div className="user-profile-popover">
            {/* Top Pointer Triangle */}
            <div className="popover-arrow" />

            {/* Header: Avatar, Full Name, Role */}
            <div className="popover-user-header">
              <div className="popover-avatar-circle">
                <span>{userInitial}</span>
              </div>
              <div className="popover-user-meta">
                <h3 className="popover-user-name">{user.name}</h3>
                <span className="popover-user-role">{getRoleLabel()}</span>
              </div>
            </div>

            {/* Menu Items */}
            <div className="popover-menu-list">
              {/* Home */}
              <Link
                to="/"
                className={`popover-menu-item ${location.pathname === '/' ? 'active' : ''}`}
                onClick={() => setUserMenuOpen(false)}
              >
                <span className="popover-icon home-icon">
                  <Home size={18} />
                </span>
                <span className="popover-item-text">Home</span>
              </Link>

              {/* Role Dashboard */}
              <Link
                to={`/${user.role}/dashboard`}
                className={`popover-menu-item ${location.pathname.includes('/dashboard') ? 'active' : ''}`}
                onClick={() => setUserMenuOpen(false)}
              >
                <span className="popover-icon dashboard-icon">
                  <LayoutDashboard size={18} />
                </span>
                <span className="popover-item-text">{getRoleLabel()} Dashboard</span>
              </Link>

              {/* Certificates */}
              <Link
                to={getCertificatePath()}
                className={`popover-menu-item ${location.pathname.includes('certificate') ? 'active' : ''}`}
                onClick={() => setUserMenuOpen(false)}
              >
                <span className="popover-icon cert-icon">
                  <Award size={18} />
                </span>
                <span className="popover-item-text">Certificates</span>
              </Link>

              {/* Logout */}
              <button
                type="button"
                className="popover-menu-item logout-item"
                onClick={handleLogout}
              >
                <span className="popover-icon logout-icon">
                  <LogOut size={18} />
                </span>
                <span className="popover-item-text">Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}