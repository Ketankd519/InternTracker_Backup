import { useEffect, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { X, LogOut } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { SidebarContext } from "../context/SidebarContext";
import "./TMSidebar.css";

// Helper to reliably render either Lucide components, elements, or string emojis
function renderSidebarIcon(icon) {
  if (!icon) return null;
  if (typeof icon === "string") {
    return <span className="stm-sidebar-emoji">{icon}</span>;
  }
  const IconComponent = icon;
  return <IconComponent size={19} />;
}

export default function ResponsiveSidebar({
  brandTitle = "InternTrack",
  panelTitle = "Dashboard",
  roleBadge = "",
  menuItems = [],
}) {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext) || {};
  const { isSidebarOpen, closeSidebar, setHasSidebar } = useContext(SidebarContext);

  // Notify SidebarContext that a role sidebar is active on this page
  useEffect(() => {
    setHasSidebar(true);
    return () => setHasSidebar(false);
  }, [setHasSidebar]);

  // Handle ESC key to close sidebar
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeSidebar();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeSidebar]);

  // Lock body scroll on mobile when sidebar is open
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.classList.add("stm-scroll-locked");
    } else {
      document.body.classList.remove("stm-scroll-locked");
    }
    return () => {
      document.body.classList.remove("stm-scroll-locked");
    };
  }, [isSidebarOpen]);

  const handleLogout = () => {
    closeSidebar();
    if (logout) {
      logout();
      navigate("/login");
    }
  };

  return (
    <>
      {/* Backdrop overlay for mobile drawer */}
      <div
        className={`stm-sidebar-backdrop ${isSidebarOpen ? "active" : ""}`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      {/* Sidebar Drawer */}
      <aside
        className={`stm-sidebar ${isSidebarOpen ? "open" : ""}`}
        aria-label="Sidebar navigation"
      >
        {/* Sidebar Header */}
        <div className="stm-sidebar-header">
          <div className="stm-sidebar-brand-wrapper">
            <h2 className="stm-sidebar-brand">{brandTitle}</h2>
            <div className="stm-sidebar-subtitle-row">
              <span className="stm-sidebar-subtitle">{panelTitle}</span>
              {roleBadge && (
                <span className="stm-role-badge sidebar-badge">{roleBadge}</span>
              )}
            </div>
          </div>

          {/* Close button visible on mobile drawer */}
          <button
            type="button"
            className="stm-sidebar-close"
            onClick={closeSidebar}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="stm-sidebar-nav">
          <ul className="stm-sidebar-menu">
            {menuItems.map((item) => (
              <li key={item.name} className="stm-sidebar-item">
                {item.disabled ? (
                  <div
                    className="stm-sidebar-link disabled"
                    title="Feature coming soon"
                  >
                    <span className="stm-sidebar-icon">
                      {renderSidebarIcon(item.icon)}
                    </span>
                    <span className="stm-sidebar-text">{item.name}</span>
                    <span className="sidebar-coming-soon">Soon</span>
                  </div>
                ) : (
                  <NavLink
                    to={item.path}
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                      isActive
                        ? "stm-sidebar-link active"
                        : "stm-sidebar-link"
                    }
                  >
                    <span className="stm-sidebar-icon">
                      {renderSidebarIcon(item.icon)}
                    </span>
                    <span className="stm-sidebar-text">{item.name}</span>
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar Footer with Logged-in User Profile & Logout */}
        {user && (
          <div className="stm-sidebar-footer">
            <div className="stm-sidebar-user-card">
              <div className="stm-sidebar-user-avatar">
                {(user.name ? user.name.charAt(0) : "U").toUpperCase()}
              </div>
              <div className="stm-sidebar-user-details">
                <span className="stm-sidebar-user-name">
                  {user.name || "User"}
                </span>
                <span className="stm-sidebar-user-role">
                  {user.role || roleBadge || "Logged in"}
                </span>
              </div>
              <button
                type="button"
                className="stm-sidebar-logout-btn"
                onClick={handleLogout}
                title="Log out"
                aria-label="Log out"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
