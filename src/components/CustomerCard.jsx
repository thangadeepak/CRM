import React from 'react';
import { Mail, Phone, Building2, DollarSign, Calendar, Edit, Trash2 } from 'lucide-react';

const CustomerCard = ({ customer, onEdit, onDelete }) => {
  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'lead': return 'badge-lead';
      case 'contact': return 'badge-contact';
      case 'prospect': return 'badge-prospect';
      case 'customer': return 'badge-customer';
      default: return 'badge-inactive';
    }
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val || 0);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="customer-card glass-panel glass-panel-interactive">
      <div className="card-header">
        <div className="customer-meta">
          <span className="customer-avatar">
            {customer.name?.charAt(0).toUpperCase() || 'C'}
          </span>
          <div>
            <h3 className="customer-name">{customer.name}</h3>
            <p className="customer-agent">Agent: {customer.assignedAgent || 'Unassigned'}</p>
          </div>
        </div>
        <span className={`badge ${getStatusBadgeClass(customer.status)}`}>
          {customer.status}
        </span>
      </div>

      <div className="card-body">
        <div className="info-row">
          <Building2 size={16} className="info-icon" />
          <span className="info-text">{customer.company || 'No Company'}</span>
        </div>
        <div className="info-row">
          <Mail size={16} className="info-icon" />
          <a href={`mailto:${customer.email}`} className="info-link">{customer.email}</a>
        </div>
        <div className="info-row">
          <Phone size={16} className="info-icon" />
          <a href={`tel:${customer.phone}`} className="info-link">{customer.phone}</a>
        </div>
        <div className="info-row deal-value">
          <DollarSign size={16} className="deal-icon" />
          <span className="deal-text">Pipeline: <strong>{formatCurrency(customer.value)}</strong></span>
        </div>
      </div>

      <hr className="card-divider" />

      <div className="card-footer">
        <div className="date-info">
          <Calendar size={14} className="date-icon" />
          <span>{formatDate(customer.createdAt)}</span>
        </div>
        <div className="card-actions">
          <button 
            className="action-btn edit-btn" 
            onClick={() => onEdit(customer.id || customer._id)}
            title="Edit Customer"
          >
            <Edit size={16} />
          </button>
          <button 
            className="action-btn delete-btn" 
            onClick={() => onDelete(customer.id || customer._id)}
            title="Delete Customer"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <style>{`
        .customer-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          height: 100%;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 0.5rem;
        }

        .customer-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .customer-avatar {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.2);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.1rem;
        }

        .customer-name {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .customer-agent {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.1rem;
        }

        .card-body {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          flex-grow: 1;
        }

        .info-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .info-icon {
          color: var(--text-muted);
        }

        .info-link {
          color: var(--text-secondary);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .info-link:hover {
          color: var(--accent-primary);
        }

        .deal-value {
          margin-top: 0.4rem;
          color: var(--text-primary);
        }

        .deal-icon {
          color: var(--color-customer);
        }

        .card-divider {
          border: none;
          height: 1px;
          background: var(--glass-border);
        }

        .card-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .date-info {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--text-muted);
          font-size: 0.8rem;
        }

        .card-actions {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.4rem;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
          border: 1px solid transparent;
        }

        .edit-btn {
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.03);
          border-color: var(--glass-border);
        }

        .edit-btn:hover {
          color: var(--accent-primary);
          background: rgba(99, 102, 241, 0.1);
          border-color: rgba(99, 102, 241, 0.2);
        }

        .delete-btn {
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.03);
          border-color: var(--glass-border);
        }

        .delete-btn:hover {
          color: var(--color-inactive);
          background: rgba(248, 113, 113, 0.1);
          border-color: rgba(248, 113, 113, 0.2);
        }
      `}</style>
    </div>
  );
};

export default CustomerCard;
