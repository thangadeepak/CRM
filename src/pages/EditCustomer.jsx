import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, Building2, DollarSign, UserCheck, FileText, Check } from 'lucide-react';
import { apiService } from '../services/api';
import Loader from '../components/Loader';

const EditCustomer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    status: 'Lead',
    value: '',
    assignedAgent: '',
    notes: ''
  });

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const customer = await apiService.getCustomerById(id);
        setFormData({
          name: customer.name || '',
          email: customer.email || '',
          phone: customer.phone || '',
          company: customer.company || '',
          status: customer.status || 'Lead',
          value: customer.value ?? '',
          assignedAgent: customer.assignedAgent || '',
          notes: customer.notes || ''
        });
      } catch (err) {
        setError('Failed to load customer profile details.');
      } finally {
        setLoading(false);
      }
    };
    fetchCustomer();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    setError('');
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Customer name is required.');
      return false;
    }
    if (!formData.email.trim()) {
      setError('Customer email is required.');
      return false;
    }
    if (!formData.phone.trim()) {
      setError('Phone number is required.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSaving(true);
    setError('');

    try {
      await apiService.updateCustomer(id, {
        ...formData,
        value: Number(formData.value) || 0
      });
      navigate('/customers');
    } catch (err) {
      setError(err.message || 'Failed to update customer record.');
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="edit-customer-page">
      <div className="form-header-section">
        <button className="back-btn" onClick={() => navigate('/customers')}>
          <ArrowLeft size={16} />
          <span>Back to Customers</span>
        </button>
        <h1 className="gradient-text" style={{ marginTop: '1rem' }}>Edit Customer</h1>
        <p className="subtitle">Modify details and update client account information.</p>
      </div>

      {error && (
        <div className="error-message-box" style={{ marginTop: '1.5rem', maxWidth: '800px' }}>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="glass-panel form-card-container" style={{ marginTop: '2rem' }}>
        <div className="form-grid">
          {/* Left Column */}
          <div className="form-column">
            <div className="form-group">
              <label className="form-label" htmlFor="name">Full Name *</label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  className="form-input" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address *</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  className="form-input" 
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="phone">Phone Number *</label>
              <div className="input-with-icon">
                <Phone size={18} className="input-icon" />
                <input 
                  type="text" 
                  id="phone" 
                  name="phone"
                  className="form-input" 
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="company">Company Name</label>
              <div className="input-with-icon">
                <Building2 size={18} className="input-icon" />
                <input 
                  type="text" 
                  id="company" 
                  name="company"
                  className="form-input" 
                  value={formData.company}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="form-column">
            <div className="form-group">
              <label className="form-label" htmlFor="status">CRM Status</label>
              <div className="input-with-icon">
                <UserCheck size={18} className="input-icon" />
                <select 
                  id="status" 
                  name="status"
                  className="form-input" 
                  style={{ appearance: 'none', paddingRight: '2.5rem' }}
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Lead">Lead</option>
                  <option value="Contact">Contact</option>
                  <option value="Prospect">Prospect</option>
                  <option value="Customer">Customer</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="value">Deal Pipeline Value ($)</label>
              <div className="input-with-icon">
                <DollarSign size={18} className="input-icon" />
                <input 
                  type="number" 
                  id="value" 
                  name="value"
                  className="form-input" 
                  value={formData.value}
                  onChange={handleInputChange}
                  min="0"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="assignedAgent">Assigned Sales Agent</label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <input 
                  type="text" 
                  id="assignedAgent" 
                  name="assignedAgent"
                  className="form-input" 
                  value={formData.assignedAgent}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label" htmlFor="notes">Internal Notes & History</label>
              <div className="input-with-icon" style={{ alignItems: 'flex-start' }}>
                <FileText size={18} className="input-icon" style={{ marginTop: '0.75rem' }} />
                <textarea 
                  id="notes" 
                  name="notes"
                  className="form-input" 
                  style={{ minHeight: '100px', resize: 'vertical' }}
                  value={formData.notes}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="form-actions-wrapper">
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={() => navigate('/customers')}
            disabled={saving}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={saving}
          >
            {saving ? (
              <span className="spinner-border"></span>
            ) : (
              <>
                <Check size={16} />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </form>

      <style>{`
        .form-header-section {
          animation: fadeIn 0.3s ease-out;
        }

        .back-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          padding: 0.25rem 0.5rem;
          border-radius: 6px;
          transition: all var(--transition-fast);
        }

        .back-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.03);
        }

        .form-card-container {
          padding: 2.5rem;
          max-width: 900px;
          animation: fadeIn 0.4s ease-out;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .form-card-container {
            padding: 1.5rem;
          }
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          color: var(--text-muted);
          pointer-events: none;
        }

        .input-with-icon .form-input {
          padding-left: 2.75rem;
        }

        .form-actions-wrapper {
          margin-top: 2rem;
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          border-top: 1px solid var(--glass-border);
          padding-top: 1.5rem;
        }

        .spinner-border {
          display: inline-block;
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: #fff;
          animation: spin 0.8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default EditCustomer;
