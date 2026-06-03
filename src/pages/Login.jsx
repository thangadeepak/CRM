import React, { useState } from 'react';
import { useAuth } from '../App';
import { Layers, Mail, Lock, User, ArrowRight } from 'lucide-react';

const Login = () => {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const validateForm = () => {
    if (isRegister && !formData.username.trim()) {
      setError('Username is required.');
      return false;
    }
    if (!formData.email.trim()) {
      setError('Email is required.');
      return false;
    }
    if (!formData.password) {
      setError('Password is required.');
      return false;
    }
    if (isRegister && formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError('');

    try {
      if (isRegister) {
        await register({
          username: formData.username,
          email: formData.email,
          password: formData.password
        });
      } else {
        await login({
          email: formData.email,
          password: formData.password
        });
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-card-wrapper glass-panel">
        <div className="login-card-header">
          <div className="login-logo">
            <div className="logo-icon">
              <Layers size={24} color="#fff" />
            </div>
            <h2 className="logo-text">
              Antigravity <span className="brand-gradient font-bold">CRM</span>
            </h2>
          </div>
          <p className="login-subtitle">
            {isRegister ? 'Create an account to get started' : 'Sign in to access your dashboard'}
          </p>
        </div>

        <div className="tab-buttons">
          <button 
            type="button"
            className={`tab-btn ${!isRegister ? 'active' : ''}`}
            onClick={() => { setIsRegister(false); setError(''); }}
          >
            Sign In
          </button>
          <button 
            type="button"
            className={`tab-btn ${isRegister ? 'active' : ''}`}
            onClick={() => { setIsRegister(true); setError(''); }}
          >
            Register
          </button>
        </div>

        {error && (
          <div className="error-message-box">
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          {isRegister && (
            <div className="form-group">
              <label className="form-label" htmlFor="username">Username</label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <input 
                  type="text" 
                  id="username" 
                  name="username"
                  className="form-input" 
                  placeholder="admin"
                  value={formData.username}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />
              <input 
                type="email" 
                id="email" 
                name="email"
                className="form-input" 
                placeholder="admin@crm.com"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input 
                type="password" 
                id="password" 
                name="password"
                className="form-input" 
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {isRegister && (
            <div className="form-group">
              <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input 
                  type="password" 
                  id="confirmPassword" 
                  name="confirmPassword"
                  className="form-input" 
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          )}

          <button 
            type="submit" 
            className="btn btn-primary login-submit-btn" 
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-border"></span>
            ) : (
              <>
                <span>{isRegister ? 'Create Account' : 'Sign In'}</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="demo-credentials">
          <p><strong>Demo Mode Available:</strong></p>
          <p>Login: <code>admin@crm.com</code> / <code>password123</code></p>
        </div>
      </div>

      <style>{`
        .login-page-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background-color: var(--bg-primary);
          background-image: 
            radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%),
            radial-gradient(at 100% 100%, rgba(139, 92, 246, 0.15) 0px, transparent 50%);
          padding: 1.5rem;
        }

        .login-card-wrapper {
          width: 100%;
          max-width: 440px;
          padding: 2.5rem;
          background: rgba(19, 26, 45, 0.5);
        }

        .login-card-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 2rem;
          text-align: center;
        }

        .login-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .login-subtitle {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .tab-buttons {
          display: flex;
          background: rgba(11, 15, 25, 0.5);
          border-radius: 10px;
          padding: 0.25rem;
          margin-bottom: 1.5rem;
          border: 1px solid var(--glass-border);
        }

        .tab-btn {
          flex: 1;
          padding: 0.6rem;
          background: none;
          border: none;
          color: var(--text-secondary);
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: 0.9rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .tab-btn.active {
          background: var(--bg-tertiary);
          color: var(--text-primary);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
        }

        .error-message-box {
          background: rgba(248, 113, 113, 0.1);
          border: 1px solid rgba(248, 113, 113, 0.2);
          color: var(--color-inactive);
          padding: 0.75rem 1rem;
          border-radius: 10px;
          font-size: 0.85rem;
          margin-bottom: 1.5rem;
          text-align: left;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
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

        .login-submit-btn {
          width: 100%;
          margin-top: 0.5rem;
          height: 48px;
        }

        .spinner-border {
          display: inline-block;
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: #fff;
          animation: spin 0.8s linear infinite;
        }

        .demo-credentials {
          margin-top: 2rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px dashed var(--glass-border);
          border-radius: 10px;
          font-size: 0.8rem;
          color: var(--text-muted);
          text-align: center;
        }

        .demo-credentials code {
          background: var(--bg-tertiary);
          color: var(--accent-primary);
          padding: 0.1rem 0.3rem;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default Login;
