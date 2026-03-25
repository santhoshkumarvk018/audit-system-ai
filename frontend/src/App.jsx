import React, { useState } from 'react';
import TrustScoreWidget from './components/TrustScoreWidget';
import DriftMonitor from './components/DriftMonitor';
import RiskAlerts from './components/RiskAlerts';
import AuditLogs from './components/AuditLogs';
import ModelRegistry from './components/ModelRegistry';
import GovernancePolicy from './components/GovernancePolicy';
import { Cpu, LayoutDashboard, ShieldCheck, Database, Settings } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const getSubTitle = () => {
    switch(activeTab) {
      case 'dashboard': return 'Real-time decision audit & continuous model supervision';
      case 'logs': return 'Review historical governance and system actions';
      case 'registry': return 'Manage deployed AI operational environments';
      case 'policy': return 'Configure and govern autonomous response logic';
      default: return '';
    }
  };

  const getTitle = () => {
    switch(activeTab) {
      case 'dashboard': return 'Autonomous Risk Intelligence';
      case 'logs': return 'Audit Logs';
      case 'registry': return 'Model Registry';
      case 'policy': return 'Governance Policy';
      default: return 'AI Sentinel';
    }
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return (
          <>
            <div className="grid-2">
              <TrustScoreWidget />
              <div className="glass-panel">
                <h3 style={{ marginBottom: '24px' }}>Monitored Endpoints</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff', fontSize: '1rem' }}>Credit Approval Model</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>model-core-v2 (production)</div>
                    </div>
                    <div className="status-badge low">Active</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff', fontSize: '1rem' }}>Risk Assessment NLP</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>nlp-risk-v1 (canary)</div>
                    </div>
                    <div className="status-badge medium">Warning</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff', fontSize: '1rem' }}>Fraud Detection Vision</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>cv-fraud-v3 (shadow)</div>
                    </div>
                    <div className="status-badge low">Active</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid-2">
              <DriftMonitor />
              <RiskAlerts />
            </div>
          </>
        );
      case 'logs':
        return <AuditLogs />;
      case 'registry':
        return <ModelRegistry />;
      case 'policy':
        return <GovernancePolicy />;
    }
  };

  return (
    <div className="dashboard-layout fade-in">
      <div className="sidebar">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Cpu size={24} color="var(--accent-primary)"/> AI Sentinel
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}><LayoutDashboard size={18}/> Dashboard</div>
          <div className={`nav-item ${activeTab === 'logs' ? 'active' : ''}`} onClick={() => setActiveTab('logs')}><ShieldCheck size={18}/> Audit Logs</div>
          <div className={`nav-item ${activeTab === 'registry' ? 'active' : ''}`} onClick={() => setActiveTab('registry')}><Database size={18}/> Model Registry</div>
          <div className={`nav-item ${activeTab === 'policy' ? 'active' : ''}`} onClick={() => setActiveTab('policy')}><Settings size={18}/> Governance Policy</div>
        </div>

        <div style={{ marginTop: 'auto', padding: '16px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
          <p style={{ fontSize: '0.8rem', marginBottom: '8px', color: '#fff' }}>System Status</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-success)', boxShadow: '0 0 8px var(--accent-success)' }}></div>
            Monitoring Active
          </div>
        </div>
      </div>
      
      <div className="main-content">
        <div className="top-header" style={{ marginBottom: '16px' }}>
          <div>
            <h1>{getTitle()}</h1>
            <p>{getSubTitle()}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.9rem', color: '#fff' }}>Admin User</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>AI Governance Lead</div>
            </div>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              A
            </div>
          </div>
        </div>

        {renderContent()}

      </div>
    </div>
  );
}

export default App;
