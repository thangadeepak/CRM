import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, X, Layers } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}

      <aside className={`sidebar-container glass-panel ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo-icon">
              <Layers size={20} color="#fff" />
            </div>
            <span className="logo-text">
              Antigravity <span className="brand-gradient font-bold">CRM</span>
            </span>
          </div>
          <button className="sidebar-close-btn" onClick={onClose} aria-label="Close Sidebar">
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink 
            to="/customers" 
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            end
            onClick={onClose}
          >
            <Users size={20} />
            <span>Customers</span>
          </NavLink>

          <NavLink 
            to="/customers/add" 
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <UserPlus size={20} />
            <span>Add Customer</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <p className="version-tag">Version 1.0.0</p>
        </div>
      </aside>

      <style>{`
        .sidebar-container {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: var(--sidebar-width);
          height: 100vh;
          z-index: 101;
          border-radius: 0;
          border-top: none;
          border-left: none;
          border-bottom: none;
          border-right: 1px solid var(--glass-border);
          background: rgba(11, 15, 25, 0.9);
          display: flex;
          flex-direction: column;
          transition: transform var(--transition-normal);
        }

        .sidebar-header {
          height: var(--navbar-height);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 1.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(99, 102, 241, 0.3);
        }

        .logo-text {
          font-weight: 700;
          font-size: 1.15rem;
          color: var(--text-primary);
        }

        .sidebar-close-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          display: none;
          align-items: center;
          justify-content: center;
          padding: 0.4rem;
          border-radius: 6px;
        }

        .sidebar-close-btn:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .sidebar-nav {
          flex-grow: 1;
          padding: 1.5rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1rem;
          border-radius: 12px;
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          transition: all var(--transition-fast);
        }

        .sidebar-link:hover {
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-primary);
        }

        .sidebar-link.active {
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.05) 100%);
          color: var(--text-primary);
          border: 1px solid rgba(99, 102, 241, 0.2);
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.05);
        }

        .sidebar-link.active svg {
          color: var(--accent-primary);
          filter: drop-shadow(0 0 5px rgba(99, 102, 241, 0.5));
        }

        .sidebar-footer {
          padding: 1.5rem;
          border-top: 1px solid var(--glass-border);
          text-align: center;
        }

        .version-tag {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .sidebar-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(3, 7, 18, 0.6);
          backdrop-filter: blur(4px);
          z-index: 100;
          animation: fadeIn 0.2s ease-out;
        }

        @media (max-width: 1024px) {
          .sidebar-container {
            transform: translateX(-100%);
          }
          
          .sidebar-container.sidebar-open {
            transform: translateX(0);
          }

          .sidebar-close-btn {
            display: flex;
          }
        }
      `}</style>
    </>
  );
};

export default Sidebar;
