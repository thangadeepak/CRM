import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Users, DollarSign, Target, Percent, ArrowUpRight, Plus, Activity } from 'lucide-react';
import { apiService } from '../services/api';
import Loader from '../components/Loader';

const Dashboard = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await apiService.getCustomers();
        setCustomers(data);
      } catch (err) {
        setError('Failed to fetch dashboard statistics.');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return <Loader />;

  // Calculate Metrics
  const totalCustomers = customers.length;
  const pipelineValue = customers.reduce((sum, c) => sum + (c.value || 0), 0);
  const activeLeads = customers.filter(c => c.status === 'Lead').length;
  
  // Conversion Rate: Customers with status "Customer" / Total Customers
  const totalPaying = customers.filter(c => c.status === 'Customer').length;
  const conversionRate = totalCustomers > 0 ? Math.round((totalPaying / totalCustomers) * 100) : 0;

  // Status Distribution counts
  const statuses = ['Lead', 'Contact', 'Prospect', 'Customer', 'Inactive'];
  const statusStats = statuses.reduce((acc, status) => {
    const list = customers.filter(c => c.status === status);
    acc[status] = {
      count: list.length,
      value: list.reduce((sum, c) => sum + (c.value || 0), 0),
      percentage: totalCustomers > 0 ? Math.round((list.length / totalCustomers) * 100) : 0
    };
    return acc;
  }, {});

  // Recent Customers (3 latest)
  const recentCustomers = [...customers]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val || 0);
  };

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'lead': return 'badge-lead';
      case 'contact': return 'badge-contact';
      case 'prospect': return 'badge-prospect';
      case 'customer': return 'badge-customer';
      default: return 'badge-inactive';
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header flex-between">
        <div>
          <h1 className="gradient-text">Dashboard</h1>
          <p className="subtitle">Welcome to your CRM overview.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/customers/add')}>
          <Plus size={18} />
          <span>New Customer</span>
        </button>
      </div>

      {error && (
        <div className="error-message-box" style={{ marginTop: '1.5rem' }}>
          <span>{error}</span>
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="grid-4 stats-grid" style={{ marginTop: '2rem' }}>
        <div className="glass-panel kpi-card">
          <div className="kpi-icon-wrapper kpi-blue">
            <Users size={22} />
          </div>
          <div className="kpi-info">
            <p className="kpi-label">Total Customers</p>
            <h3 className="kpi-value">{totalCustomers}</h3>
            <span className="kpi-trend trend-up">
              <ArrowUpRight size={14} /> +12% this month
            </span>
          </div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-icon-wrapper kpi-emerald">
            <DollarSign size={22} />
          </div>
          <div className="kpi-info">
            <p className="kpi-label">Pipeline Value</p>
            <h3 className="kpi-value">{formatCurrency(pipelineValue)}</h3>
            <span className="kpi-trend trend-up">
              <ArrowUpRight size={14} /> +8.4% this month
            </span>
          </div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-icon-wrapper kpi-amber">
            <Target size={22} />
          </div>
          <div className="kpi-info">
            <p className="kpi-label">Active Leads</p>
            <h3 className="kpi-value">{activeLeads}</h3>
            <span className="kpi-trend trend-neutral">
              <ArrowUpRight size={14} /> Stable
            </span>
          </div>
        </div>

        <div className="glass-panel kpi-card">
          <div className="kpi-icon-wrapper kpi-purple">
            <Percent size={22} />
          </div>
          <div className="kpi-info">
            <p className="kpi-label">Conversion Rate</p>
            <h3 className="kpi-value">{conversionRate}%</h3>
            <span className="kpi-trend trend-up">
              <ArrowUpRight size={14} /> +3.2% vs last week
            </span>
          </div>
        </div>
      </div>

      {/* Charts & Analytics Grid */}
      <div className="grid-2 charts-grid" style={{ marginTop: '2rem' }}>
        {/* Deal Value Pipeline Progression Chart */}
        <div className="glass-panel chart-card">
          <h3 className="chart-title">Deal Pipeline by Stage</h3>
          <p className="chart-subtitle">Total cumulative contract value per sales stage.</p>
          <div className="bar-chart-container">
            {statuses.map((status) => {
              const stats = statusStats[status] || { count: 0, value: 0 };
              const maxVal = Math.max(...statuses.map(s => statusStats[s]?.value || 0), 1);
              const percentage = Math.round((stats.value / maxVal) * 100);
              
              // Map colors to statuses
              let colorVar = 'var(--color-lead)';
              if (status === 'Contact') colorVar = 'var(--color-contact)';
              if (status === 'Prospect') colorVar = 'var(--color-prospect)';
              if (status === 'Customer') colorVar = 'var(--color-customer)';
              if (status === 'Inactive') colorVar = 'var(--color-inactive)';

              return (
                <div className="bar-chart-row" key={status}>
                  <div className="bar-label-container">
                    <span className="bar-label">{status}</span>
                    <span className="bar-value">{formatCurrency(stats.value)}</span>
                  </div>
                  <div className="bar-track">
                    <div 
                      className="bar-fill" 
                      style={{ 
                        width: `${Math.max(percentage, 3)}%`, 
                        backgroundColor: colorVar,
                        boxShadow: `0 0 10px ${colorVar}40`
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Customer Distribution by Status */}
        <div className="glass-panel chart-card">
          <h3 className="chart-title">Customer Distribution</h3>
          <p className="chart-subtitle">Percentage share of database by CRM status.</p>
          <div className="distribution-content">
            <div className="donut-chart-svg-container">
              {/* Custom SVG Donut representation */}
              <svg width="180" height="180" viewBox="0 0 36 36" className="donut-chart">
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="3" />
                
                {/* Dynamically layered strokes */}
                {(() => {
                  let accumulatedPercent = 0;
                  return statuses.map((status, index) => {
                    const stats = statusStats[status] || { percentage: 0 };
                    if (stats.percentage === 0) return null;
                    
                    const strokeDasharray = `${stats.percentage} ${100 - stats.percentage}`;
                    const strokeDashoffset = 100 - accumulatedPercent + 25; // start from top
                    accumulatedPercent += stats.percentage;

                    let strokeColor = 'var(--color-lead)';
                    if (status === 'Contact') strokeColor = 'var(--color-contact)';
                    if (status === 'Prospect') strokeColor = 'var(--color-prospect)';
                    if (status === 'Customer') strokeColor = 'var(--color-customer)';
                    if (status === 'Inactive') strokeColor = 'var(--color-inactive)';

                    return (
                      <circle 
                        key={status}
                        cx="18" 
                        cy="18" 
                        r="15.915" 
                        fill="none" 
                        stroke={strokeColor} 
                        strokeWidth="3.2" 
                        strokeDasharray={strokeDasharray} 
                        strokeDashoffset={strokeDashoffset} 
                        strokeLinecap="round"
                        className="donut-segment"
                        style={{ filter: `drop-shadow(0 0 2px ${strokeColor}40)` }}
                      />
                    );
                  });
                })()}

                <g className="donut-center-text">
                  <text x="50%" y="47%" className="donut-number">{totalCustomers}</text>
                  <text x="50%" y="65%" className="donut-label">TOTAL</text>
                </g>
              </svg>
            </div>

            <div className="distribution-legend">
              {statuses.map(status => {
                const stats = statusStats[status] || { count: 0, percentage: 0 };
                
                let dotColor = 'var(--color-lead)';
                if (status === 'Contact') dotColor = 'var(--color-contact)';
                if (status === 'Prospect') dotColor = 'var(--color-prospect)';
                if (status === 'Customer') dotColor = 'var(--color-customer)';
                if (status === 'Inactive') dotColor = 'var(--color-inactive)';

                return (
                  <div className="legend-item" key={status}>
                    <div className="legend-left">
                      <span className="legend-dot" style={{ backgroundColor: dotColor }}></span>
                      <span className="legend-name">{status}</span>
                    </div>
                    <span className="legend-stats">
                      <strong>{stats.count}</strong> ({stats.percentage}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Recent Activity & Quick Actions */}
      <div className="grid-3 activity-grid" style={{ marginTop: '2rem' }}>
        <div className="glass-panel recent-activity-card" style={{ gridColumn: 'span 2' }}>
          <div className="card-heading-section flex-between">
            <div className="heading-left">
              <Activity size={18} className="activity-icon" />
              <h3>Recent Contacts</h3>
            </div>
            <Link to="/customers" className="view-all-link">View All Customers</Link>
          </div>

          {recentCustomers.length === 0 ? (
            <p className="no-activity">No customers found. Create a new customer to begin.</p>
          ) : (
            <div className="activity-list">
              {recentCustomers.map((c) => (
                <div key={c.id || c._id} className="activity-item flex-between">
                  <div className="activity-user-details">
                    <span className="activity-avatar">
                      {c.name?.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <h4 className="activity-user-name">{c.name}</h4>
                      <p className="activity-user-company">{c.company || 'Private Entity'} • {formatCurrency(c.value)}</p>
                    </div>
                  </div>
                  <div className="activity-right-side">
                    <span className={`badge ${getStatusBadgeClass(c.status)}`}>
                      {c.status}
                    </span>
                    <span className="activity-time">
                      {new Date(c.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Tips Box */}
        <div className="glass-panel quick-stats-tip-card">
          <h3>Lead Management Tips</h3>
          <div className="tips-list">
            <div className="tip-item">
              <span className="tip-number">01</span>
              <p>Keep information fresh. Edit customer notes right after a discovery call.</p>
            </div>
            <div className="tip-item">
              <span className="tip-number">02</span>
              <p>Convert leads into Prospects once you verify budget and project timelines.</p>
            </div>
            <div className="tip-item">
              <span className="tip-number">03</span>
              <p>Re-engage "Inactive" customers every 6 months to explore potential renewals.</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-page {
          animation: fadeIn 0.4s ease-out;
        }

        .subtitle {
          color: var(--text-secondary);
          margin-top: 0.2rem;
          font-size: 0.95rem;
        }

        /* KPI Cards */
        .kpi-card {
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .kpi-icon-wrapper {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .kpi-blue {
          background: rgba(56, 189, 248, 0.1);
          color: var(--color-contact);
          border: 1px solid rgba(56, 189, 248, 0.2);
        }

        .kpi-emerald {
          background: rgba(52, 211, 153, 0.1);
          color: var(--color-customer);
          border: 1px solid rgba(52, 211, 153, 0.2);
        }

        .kpi-amber {
          background: rgba(251, 191, 36, 0.1);
          color: var(--color-lead);
          border: 1px solid rgba(251, 191, 36, 0.2);
        }

        .kpi-purple {
          background: rgba(167, 139, 250, 0.1);
          color: var(--color-prospect);
          border: 1px solid rgba(167, 139, 250, 0.2);
        }

        .kpi-info {
          display: flex;
          flex-direction: column;
        }

        .kpi-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .kpi-value {
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0.2rem 0;
        }

        .kpi-trend {
          font-size: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.2rem;
          font-weight: 500;
        }

        .trend-up {
          color: var(--color-customer);
        }

        .trend-neutral {
          color: var(--text-muted);
        }

        /* Charts */
        .chart-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
        }

        .chart-title {
          font-size: 1.15rem;
          font-weight: 600;
        }

        .chart-subtitle {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-top: 0.1rem;
          margin-bottom: 1.5rem;
        }

        .bar-chart-container {
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
          justify-content: center;
          height: 100%;
        }

        .bar-chart-row {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .bar-label-container {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .bar-label {
          color: var(--text-secondary);
        }

        .bar-value {
          color: var(--text-primary);
          font-weight: 600;
        }

        .bar-track {
          height: 8px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 4px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .bar-fill {
          height: 100%;
          border-radius: 4px;
          transition: width 1s ease-out;
        }

        .distribution-content {
          display: flex;
          align-items: center;
          justify-content: space-around;
          gap: 1rem;
          flex-grow: 1;
        }

        @media (max-width: 600px) {
          .distribution-content {
            flex-direction: column;
            gap: 1.5rem;
          }
        }

        .donut-chart-svg-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .donut-chart {
          transform: rotate(-90deg);
        }

        .donut-segment {
          transition: stroke-dasharray 0.5s ease-in-out;
        }

        .donut-center-text {
          transform: rotate(90deg);
          transform-origin: 50% 50%;
        }

        .donut-number {
          fill: var(--text-primary);
          font-size: 0.55rem;
          font-weight: 700;
          text-anchor: middle;
        }

        .donut-label {
          fill: var(--text-muted);
          font-size: 0.2rem;
          letter-spacing: 0.1em;
          text-anchor: middle;
          font-weight: 600;
        }

        .distribution-legend {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          width: 50%;
          min-width: 160px;
        }

        @media (max-width: 600px) {
          .distribution-legend {
            width: 100%;
          }
        }

        .legend-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
        }

        .legend-left {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .legend-name {
          color: var(--text-secondary);
        }

        .legend-stats {
          color: var(--text-primary);
        }

        /* Recent Activity */
        .recent-activity-card {
          padding: 1.5rem;
        }

        .card-heading-section {
          border-bottom: 1px solid var(--glass-border);
          padding-bottom: 1rem;
          margin-bottom: 1rem;
        }

        .heading-left {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .heading-left h3 {
          font-size: 1.15rem;
        }

        .activity-icon {
          color: var(--accent-primary);
        }

        .view-all-link {
          font-size: 0.85rem;
          color: var(--accent-primary);
          text-decoration: none;
          font-weight: 500;
        }

        .view-all-link:hover {
          text-decoration: underline;
        }

        .no-activity {
          padding: 2rem 0;
          color: var(--text-muted);
          text-align: center;
          font-size: 0.9rem;
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .activity-item {
          padding: 0.75rem 1rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--glass-border);
          transition: background var(--transition-fast);
        }

        .activity-item:hover {
          background: rgba(255, 255, 255, 0.03);
          border-color: rgba(255, 255, 255, 0.1);
        }

        .activity-user-details {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .activity-avatar {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(99, 102, 241, 0.15);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .activity-user-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .activity-user-company {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.1rem;
        }

        .activity-right-side {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .activity-time {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Tips Card */
        .quick-stats-tip-card {
          padding: 1.5rem;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(139, 92, 246, 0.02) 100%);
        }

        .quick-stats-tip-card h3 {
          font-size: 1.1rem;
          margin-bottom: 1.25rem;
          color: var(--text-primary);
        }

        .tips-list {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }

        .tip-item {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
        }

        .tip-number {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent-primary);
          background: rgba(99, 102, 241, 0.15);
          padding: 0.1rem 0.4rem;
          border-radius: 4px;
        }

        .tip-item p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
