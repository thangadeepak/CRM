import React, { useState } from 'react';
import { LogOut, User, Bell, Search, Menu } from 'lucide-react';

const Navbar = ({ currentUser, onLogout, toggleSidebar }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav className="navbar-container glass-panel">
      <div className="navbar-left">
        <button className="sidebar-toggle-btn" onClick={toggleSidebar} aria-label="Toggle Sidebar">
          <Menu size={20} />
        </button>
        <div className="navbar-search">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Quick search..." className="search-input" />
        </div>
      </div>

      <div className="navbar-right">
        <button className="nav-icon-btn" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-badge"></span>
        </button>

        <div className="user-profile-menu">
          <button 
            className="profile-trigger" 
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div className="avatar-circle">
              {currentUser?.username?.charAt(0).toUpperCase() || 'A'}
            </div>
            <span className="profile-name">{currentUser?.username || 'User'}</span>
          </button>

          {showDropdown && (
            <div className="profile-dropdown glass-panel">
              <div className="dropdown-header">
                <p className="dropdown-username">{currentUser?.username}</p>
                <p className="dropdown-email">{currentUser?.email}</p>
              </div>
              <hr className="dropdown-divider" />
              <button className="dropdown-item logout-btn" onClick={onLogout}>
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .navbar-container {
          position: fixed;
          top: 0;
          right: 0;
          left: 0;
          height: var(--navbar-height);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
          z-index: 100;
          border-radius: 0;
          border-bottom: 1px solid var(--glass-border);
          border-left: none;
          border-right: none;
          border-top: none;
          background: rgba(11, 15, 25, 0.7);
        }

        .navbar-left {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .sidebar-toggle-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          display: none;
          align-items: center;
          justify-content: center;
          padding: 0.5rem;
          border-radius: 8px;
          transition: all var(--transition-fast);
        }

        .sidebar-toggle-btn:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        @media (max-width: 1024px) {
          .sidebar-toggle-btn {
            display: flex;
          }
          .navbar-container {
            padding: 0 1rem;
          }
        }

        .navbar-search {
          display: flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--glass-border);
          border-radius: 10px;
          padding: 0.4rem 0.8rem;
          width: 280px;
          transition: all var(--transition-fast);
        }

        .navbar-search:focus-within {
          background: rgba(255, 255, 255, 0.08);
          border-color: var(--accent-primary);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .search-icon {
          color: var(--text-muted);
          margin-right: 0.5rem;
        }

        .search-input {
          background: none;
          border: none;
          outline: none;
          color: var(--text-primary);
          font-family: var(--font-sans);
          font-size: 0.9rem;
          width: 100%;
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .nav-icon-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          position: relative;
          padding: 0.5rem;
          border-radius: 8px;
          transition: all var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .nav-icon-btn:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .notification-badge {
          position: absolute;
          top: 6px;
          right: 6px;
          width: 8px;
          height: 8px;
          background-color: var(--accent-secondary);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--accent-secondary);
        }

        .user-profile-menu {
          position: relative;
        }

        .profile-trigger {
          background: none;
          border: none;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          padding: 0.25rem 0.5rem;
          border-radius: 10px;
          transition: all var(--transition-fast);
        }

        .profile-trigger:hover {
          background: var(--bg-tertiary);
        }

        .avatar-circle {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.95rem;
          box-shadow: 0 4px 10px rgba(99, 102, 241, 0.2);
        }

        .profile-name {
          color: var(--text-primary);
          font-weight: 500;
          font-size: 0.95rem;
        }

        @media (max-width: 600px) {
          .profile-name, .navbar-search {
            display: none;
          }
        }

        .profile-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          width: 220px;
          padding: 0.8rem;
          background: var(--bg-secondary);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
          animation: fadeIn 0.2s ease-out;
        }

        .dropdown-header {
          padding: 0.4rem 0.6rem;
        }

        .dropdown-username {
          font-weight: 600;
          color: var(--text-primary);
          font-size: 0.95rem;
        }

        .dropdown-email {
          color: var(--text-muted);
          font-size: 0.8rem;
          margin-top: 0.1rem;
        }

        .dropdown-divider {
          border: none;
          height: 1px;
          background: var(--glass-border);
          margin: 0.6rem 0;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.6rem;
          background: none;
          border: none;
          border-radius: 8px;
          color: var(--text-secondary);
          font-family: var(--font-sans);
          font-size: 0.9rem;
          cursor: pointer;
          text-align: left;
          transition: all var(--transition-fast);
        }

        .dropdown-item:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .logout-btn {
          color: var(--color-inactive);
        }

        .logout-btn:hover {
          background: rgba(248, 113, 113, 0.1);
          color: var(--color-inactive);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
