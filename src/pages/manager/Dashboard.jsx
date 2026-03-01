import { useState, useEffect } from 'react';
import './Dashboard.css';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [agencies, setAgencies] = useState([
    {
      id: 1,
      name: 'Elite Insurance Partners',
      email: 'contact@eliteinsurance.com',
      agentCount: 24,
      policies: 156,
      revenue: '$245,600',
      status: 'pending',
      joinDate: '2025-12-01'
    },
    {
      id: 2,
      name: 'ProCare Insurance Group',
      email: 'info@procare.com',
      agentCount: 18,
      policies: 98,
      revenue: '$156,400',
      status: 'approved',
      joinDate: '2025-11-15'
    },
    {
      id: 3,
      name: 'QuickInsure Solutions',
      email: 'support@quickinsure.com',
      agentCount: 12,
      policies: 67,
      revenue: '$89,200',
      status: 'pending',
      joinDate: '2026-01-10'
    }
  ]);

  const [policies, setPolicies] = useState([
    {
      id: 'POL001',
      policyNumber: 'INS-2025-001',
      holder: 'John Smith',
      type: 'Life Insurance',
      agency: 'Elite Insurance Partners',
      premium: '$350/month',
      status: 'active',
      startDate: '2025-06-01'
    },
    {
      id: 'POL002',
      policyNumber: 'INS-2025-002',
      holder: 'Sarah Johnson',
      type: 'Health Insurance',
      agency: 'ProCare Insurance Group',
      premium: '$200/month',
      status: 'active',
      startDate: '2025-07-15'
    },
    {
      id: 'POL003',
      policyNumber: 'INS-2025-003',
      holder: 'Mike Davis',
      type: 'Motor Insurance',
      agency: 'QuickInsure Solutions',
      premium: '$150/month',
      status: 'inactive',
      startDate: '2025-08-20'
    }
  ]);

  const [products] = useState([
    {
      id: 1,
      name: 'Life Insurance Plus',
      description: 'Comprehensive life coverage with cash benefits',
      premiumRange: '$200 - $500/month',
      policies: 2845,
      iconType: 'heart'
    },
    {
      id: 2,
      name: 'Health Shield',
      description: 'Complete health coverage with hospital benefits',
      premiumRange: '$150 - $400/month',
      policies: 3421,
      iconType: 'hospital'
    },
    {
      id: 3,
      name: 'Motor Guard',
      description: 'Car and vehicle protection with 24/7 support',
      premiumRange: '$100 - $300/month',
      policies: 1956,
      iconType: 'car'
    },
    {
      id: 4,
      name: 'Travel Safe',
      description: 'Travel protection including medical emergencies',
      premiumRange: '$50 - $150/month',
      policies: 1203,
      iconType: 'plane'
    }
  ]);

  const handleAgencyApproval = (id, approved) => {
    setAgencies(agencies.map(agency =>
      agency.id === id ? { ...agency, status: approved ? 'approved' : 'rejected' } : agency
    ));
  };

  const metrics = [
    {
      title: 'Total Agencies',
      value: agencies.length,
      iconType: 'building',
      color: 'metric-blue'
    },
    {
      title: 'Active Policies',
      value: policies.filter(p => p.status === 'active').length,
      iconType: 'document',
      color: 'metric-green'
    },
    {
      title: 'Total Revenue',
      value: '$491,200',
      iconType: 'money',
      color: 'metric-purple'
    },
    {
      title: 'Pending Approvals',
      value: agencies.filter(a => a.status === 'pending').length,
      iconType: 'clock',
      color: 'metric-orange'
    }
  ];

  const renderIcon = (type) => {
    switch(type) {
      case 'building':
        return (
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15h-2v-6h2v6zm4 0h-2V7h2v10zm4 0h-2v-3h2v3z"/>
            <path d="M7 11h2v8H7zm6-4h2v12h-2zm6 2h2v10h-2z" opacity="0.3"/>
          </svg>
        );
      case 'document':
        return (
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-8-6z"/>
            <path d="M16 18H8v-2h8v2zm0-4H8v-2h8v2z" fill="white" opacity="0.7"/>
          </svg>
        );
      case 'money':
        return (
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15h-2v-6h2v6zm4-9H10v2h4V8zm4 9h-2v-3h2v3z"/>
          </svg>
        );
      case 'clock':
        return (
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-5-3V7z"/>
          </svg>
        );
      case 'heart':
        return (
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        );
      case 'hospital':
        return (
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 11h-2v4h-2v-4h-2v-2h2V8h2v4h2v2z"/>
          </svg>
        );
      case 'car':
        return (
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zm11 0c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
        );
      case 'plane':
        return (
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10.18 9L9 5h6l-1.18 4M19 9h-8l2-6h2l4 6m0 8v-2H5v2h14m0-4v-2H5v2h14" opacity="0.3"/>
            <path d="M10.18 9l1.41-4h2.82l1.41 4M19.5 9h-8L12 3h2L17 9h2.5c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5h-2.5l-2.5 4h-2l2.41-4h-7.82l2.41 4h-2l-2.5-4H2c-.83 0-1.5-.67-1.5-1.5v-5C.5 9.67 1.17 9 2 9h2.5z"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="manager-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Manager Dashboard</h1>
          <p>Monitor agencies, policies, and insurance products</p>
        </div>
        <div className="header-date">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="metrics-grid">
        {metrics.map((metric, idx) => (
          <div key={idx} className={`metric-card ${metric.color}`}>
            <div className="metric-icon">
              {renderIcon(metric.iconType)}
            </div>
            <div className="metric-info">
              <div className="metric-title">{metric.title}</div>
              <div className="metric-value">{metric.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`tab-btn ${activeTab === 'agencies' ? 'active' : ''}`}
          onClick={() => setActiveTab('agencies')}
        >
          Agencies
        </button>
        <button
          className={`tab-btn ${activeTab === 'policies' ? 'active' : ''}`}
          onClick={() => setActiveTab('policies')}
        >
          Policies
        </button>
        <button
          className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Products
        </button>
      </div>

      {/* Tab Content */}
      <div className="dashboard-content">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="tab-panel">
            <h2>Dashboard Overview</h2>
            <div className="overview-grid">
              <div className="overview-card">
                <h3>Agency Performance</h3>
                <div className="agency-mini-list">
                  {agencies.slice(0, 3).map(agency => (
                    <div key={agency.id} className="mini-agency-item">
                      <div className="mini-agency-header">
                        <h4>{agency.name}</h4>
                        <span className={`badge badge-${agency.status}`}>{agency.status}</span>
                      </div>
                      <div className="mini-agency-stats">
                        <span className="stat-badge"><strong>{agency.agentCount}</strong> Agents</span>
                        <span className="stat-badge"><strong>{agency.policies}</strong> Policies</span>
                        <span className="stat-badge"><strong>{agency.revenue}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overview-card">
                <h3>Policy Statistics</h3>
                <div className="stats-list">
                  <div className="stat-item">
                    <span>Active Policies</span>
                    <strong>{policies.filter(p => p.status === 'active').length}</strong>
                  </div>
                  <div className="stat-item">
                    <span>Inactive Policies</span>
                    <strong>{policies.filter(p => p.status === 'inactive').length}</strong>
                  </div>
                  <div className="stat-item">
                    <span>Total Premium</span>
                    <strong>${policies.length * 200}/month</strong>
                  </div>
                </div>
              </div>

              <div className="overview-card">
                <h3>Quick Actions</h3>
                <div className="action-buttons">
                  <button className="action-btn primary">+ Add New Agency</button>
                  <button className="action-btn secondary">View Reports</button>
                  <button className="action-btn secondary">Send Notifications</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Agencies Tab */}
        {activeTab === 'agencies' && (
          <div className="tab-panel">
            <h2>Manage Agencies</h2>
            <div className="table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Agency Name</th>
                    <th>Agents</th>
                    <th>Policies</th>
                    <th>Revenue</th>
                    <th>Status</th>
                    <th>Join Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {agencies.map(agency => (
                    <tr key={agency.id}>
                      <td className="agency-name">
                        <div className="agency-badge">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15h-2v-6h2v6zm4 0h-2V7h2v10zm4 0h-2v-3h2v3z"/>
                          </svg>
                        </div>
                        <div>
                          <div className="bold">{agency.name}</div>
                          <div className="small text-muted">{agency.email}</div>
                        </div>
                      </td>
                      <td>{agency.agentCount}</td>
                      <td>{agency.policies}</td>
                      <td className="revenue">{agency.revenue}</td>
                      <td>
                        <span className={`status-badge status-${agency.status}`}>
                          {agency.status}
                        </span>
                      </td>
                      <td className="text-muted">{agency.joinDate}</td>
                      <td>
                        {agency.status === 'pending' ? (
                          <div className="action-group">
                            <button
                              className="btn-approve"
                              onClick={() => handleAgencyApproval(agency.id, true)}
                              title="Approve agency"
                            >
                              ✓
                            </button>
                            <button
                              className="btn-reject"
                              onClick={() => handleAgencyApproval(agency.id, false)}
                              title="Reject agency"
                            >
                              ✕
                            </button>
                          </div>
                        ) : (
                          <button className="btn-view">View</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Policies Tab */}
        {activeTab === 'policies' && (
          <div className="tab-panel">
            <h2>Active Policies</h2>
            <div className="table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Policy Number</th>
                    <th>Holder</th>
                    <th>Type</th>
                    <th>Agency</th>
                    <th>Premium</th>
                    <th>Status</th>
                    <th>Start Date</th>
                  </tr>
                </thead>
                <tbody>
                  {policies.map(policy => (
                    <tr key={policy.id}>
                      <td className="policy-number">
                        <strong>{policy.policyNumber}</strong>
                      </td>
                      <td>{policy.holder}</td>
                      <td>
                        <div className="policy-badge">{policy.type}</div>
                      </td>
                      <td>{policy.agency}</td>
                      <td className="premium">{policy.premium}</td>
                      <td>
                        <span className={`status-badge status-${policy.status}`}>
                          {policy.status}
                        </span>
                      </td>
                      <td className="text-muted">{policy.startDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="tab-panel">
            <h2>Insurance Products</h2>
            <div className="products-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-header">
                    <div className="product-icon">
                      {renderIcon(product.iconType)}
                    </div>
                    <h3>{product.name}</h3>
                  </div>
                  <p className="product-description">{product.description}</p>
                  <div className="product-details">
                    <div className="detail-item">
                      <span className="label">Premium Range</span>
                      <span className="value">{product.premiumRange}</span>
                    </div>
                    <div className="detail-item">
                      <span className="label">Active Policies</span>
                      <span className="value">{product.policies.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}