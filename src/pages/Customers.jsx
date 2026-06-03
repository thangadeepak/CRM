import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, Grid, List, ArrowUpDown, Plus, 
  Trash2, Edit, ChevronLeft, ChevronRight, Filter, AlertTriangle 
} from 'lucide-react';
import { apiService } from '../services/api';
import CustomerCard from '../components/CustomerCard';
import Loader from '../components/Loader';

const Customers = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const data = await apiService.getCustomers();
      setCustomers(data);
    } catch (err) {
      setError('Failed to fetch customers list.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleEdit = (id) => {
    navigate(`/customers/edit/${id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await apiService.deleteCustomer(id);
        // Refresh local list
        setCustomers(customers.filter(c => c.id !== id && c._id !== id));
      } catch (err) {
        alert(err.message || 'Failed to delete customer');
      }
    }
  };

  // Filtered and Sorted list
  const filteredCustomers = customers
    .filter(c => {
      const matchesSearch = 
        c.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (sortBy === 'oldest') {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'name-desc') {
        return b.name.localeCompare(a.name);
      }
      if (sortBy === 'value-desc') {
        return b.value - a.value;
      }
      if (sortBy === 'value-asc') {
        return a.value - b.value;
      }
      return 0;
    });

  // Pagination Math
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredCustomers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);

  const paginate = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  // Reset page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, sortBy]);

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

  if (loading) return <Loader />;

  return (
    <div className="customers-page">
      <div className="page-header flex-between">
        <div>
          <h1 className="gradient-text">Customers</h1>
          <p className="subtitle">Manage contacts, pipelines, and accounts.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/customers/add')}>
          <Plus size={18} />
          <span>Add Customer</span>
        </button>
      </div>

      {error && (
        <div className="error-message-box" style={{ marginTop: '1.5rem' }}>
          <span>{error}</span>
        </div>
      )}

      {/* Toolbar Options */}
      <div className="toolbar-section glass-panel" style={{ marginTop: '2rem' }}>
        <div className="search-bar-wrapper">
          <Search size={18} className="search-bar-icon" />
          <input 
            type="text" 
            placeholder="Search by name, company, email..." 
            className="toolbar-search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="toolbar-actions">
          <div className="filter-select-wrapper">
            <Filter size={16} className="select-icon" />
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="toolbar-select"
            >
              <option value="All">All Statuses</option>
              <option value="Lead">Leads</option>
              <option value="Contact">Contacts</option>
              <option value="Prospect">Prospects</option>
              <option value="Customer">Customers</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="filter-select-wrapper">
            <ArrowUpDown size={16} className="select-icon" />
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="toolbar-select"
            >
              <option value="newest">Newest Created</option>
              <option value="oldest">Oldest Created</option>
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="value-desc">Value (High to Low)</option>
              <option value="value-asc">Value (Low to High)</option>
            </select>
          </div>

          <div className="view-mode-toggle">
            <button 
              className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              <Grid size={18} />
            </button>
            <button 
              className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
              title="Table View"
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Customers List content */}
      {filteredCustomers.length === 0 ? (
        <div className="no-results-panel glass-panel" style={{ marginTop: '2rem' }}>
          <AlertTriangle size={36} color="var(--text-muted)" />
          <h3>No customers found</h3>
          <p>We couldn't find any customers matching your criteria. Try adjusting your filters or search term.</p>
          <button className="btn btn-secondary" onClick={() => { setSearchTerm(''); setStatusFilter('All'); }}>
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          {viewMode === 'grid' ? (
            <div className="grid-3 customer-grid-container" style={{ marginTop: '2rem' }}>
              {currentItems.map((c) => (
                <CustomerCard 
                  key={c.id || c._id} 
                  customer={c} 
                  onEdit={handleEdit} 
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ) : (
            <div className="table-responsive-wrapper glass-panel" style={{ marginTop: '2rem' }}>
              <table className="glass-table">
                <thead>
                  <tr>
                    <th>Customer Name</th>
                    <th>Company</th>
                    <th>Contact Info</th>
                    <th>Assigned Agent</th>
                    <th>Value</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems.map((c) => (
                    <tr key={c.id || c._id}>
                      <td>
                        <div className="table-customer-meta">
                          <span className="table-avatar">
                            {c.name?.charAt(0).toUpperCase()}
                          </span>
                          <div>
                            <span className="table-customer-name">{c.name}</span>
                          </div>
                        </div>
                      </td>
                      <td>{c.company || '—'}</td>
                      <td>
                        <div className="table-contact-details">
                          <span className="table-email">{c.email}</span>
                          <span className="table-phone">{c.phone}</span>
                        </div>
                      </td>
                      <td>{c.assignedAgent || 'Unassigned'}</td>
                      <td className="table-deal-value">{formatCurrency(c.value)}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(c.status)}`}>
                          {c.status}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions-container">
                          <button 
                            className="table-action-btn edit"
                            onClick={() => handleEdit(c.id || c._id)}
                            title="Edit"
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            className="table-action-btn delete"
                            onClick={() => handleDelete(c.id || c._id)}
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="pagination-bar" style={{ marginTop: '2rem' }}>
              <button 
                className="pagination-arrow" 
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={18} />
              </button>
              
              <div className="pagination-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                  <button
                    key={number}
                    className={`pagination-number ${currentPage === number ? 'active' : ''}`}
                    onClick={() => paginate(number)}
                  >
                    {number}
                  </button>
                ))}
              </div>

              <button 
                className="pagination-arrow" 
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </>
      )}

      <style>{`
        .toolbar-section {
          padding: 1rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .search-bar-wrapper {
          display: flex;
          align-items: center;
          background: rgba(11, 15, 25, 0.4);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          padding: 0.5rem 1rem;
          width: 320px;
          transition: all var(--transition-fast);
        }

        .search-bar-wrapper:focus-within {
          border-color: var(--accent-primary);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .search-bar-icon {
          color: var(--text-muted);
          margin-right: 0.75rem;
        }

        .toolbar-search-input {
          background: none;
          border: none;
          outline: none;
          color: var(--text-primary);
          font-family: var(--font-sans);
          font-size: 0.95rem;
          width: 100%;
        }

        .toolbar-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .filter-select-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .select-icon {
          position: absolute;
          left: 1rem;
          color: var(--text-muted);
          pointer-events: none;
        }

        .toolbar-select {
          background: rgba(11, 15, 25, 0.4);
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
          padding: 0.6rem 1rem 0.6rem 2.5rem;
          border-radius: 12px;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          outline: none;
          cursor: pointer;
          min-width: 160px;
          transition: all var(--transition-fast);
          appearance: none;
        }

        .toolbar-select:focus {
          border-color: var(--accent-primary);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .view-mode-toggle {
          display: flex;
          background: rgba(11, 15, 25, 0.4);
          border: 1px solid var(--glass-border);
          padding: 0.25rem;
          border-radius: 10px;
        }

        .toggle-btn {
          background: none;
          border: none;
          padding: 0.4rem;
          border-radius: 6px;
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }

        .toggle-btn:hover {
          color: var(--text-primary);
        }

        .toggle-btn.active {
          background: var(--bg-tertiary);
          color: var(--accent-primary);
        }

        /* Table Specifics */
        .table-responsive-wrapper {
          overflow-x: auto;
          width: 100%;
        }

        .table-customer-meta {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .table-avatar {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.2);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.9rem;
        }

        .table-customer-name {
          font-weight: 600;
          color: var(--text-primary);
        }

        .table-contact-details {
          display: flex;
          flex-direction: column;
        }

        .table-email {
          font-size: 0.85rem;
          color: var(--text-primary);
        }

        .table-phone {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.1rem;
        }

        .table-deal-value {
          font-weight: 600;
          color: var(--text-primary);
        }

        .table-actions-container {
          display: flex;
          justify-content: flex-end;
          gap: 0.5rem;
        }

        .table-action-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.4rem;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }

        .table-action-btn:hover {
          background: var(--bg-tertiary);
        }

        .table-action-btn.edit:hover {
          color: var(--accent-primary);
        }

        .table-action-btn.delete:hover {
          color: var(--color-inactive);
        }

        /* No Results Panel */
        .no-results-panel {
          padding: 4rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 1rem;
        }

        .no-results-panel h3 {
          font-size: 1.3rem;
          color: var(--text-primary);
        }

        .no-results-panel p {
          color: var(--text-muted);
          max-width: 400px;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        /* Pagination style */
        .pagination-bar {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1rem;
        }

        .pagination-arrow {
          background: var(--bg-tertiary);
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
          padding: 0.5rem;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }

        .pagination-arrow:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .pagination-arrow:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .pagination-numbers {
          display: flex;
          gap: 0.4rem;
        }

        .pagination-number {
          background: none;
          border: 1px solid transparent;
          color: var(--text-secondary);
          width: 36px;
          height: 36px;
          border-radius: 8px;
          cursor: pointer;
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }

        .pagination-number:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.02);
        }

        .pagination-number.active {
          background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%);
          color: #fff;
          border-color: transparent;
          box-shadow: 0 4px 10px rgba(99, 102, 241, 0.2);
        }
      `}</style>
    </div>
  );
};

export default Customers;
