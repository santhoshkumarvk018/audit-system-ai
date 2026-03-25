import React, { useState, useEffect } from 'react';
import { fetchActionLogs, triggerAction } from '../services/api';
import { ShieldAlert, CheckCircle } from 'lucide-react';

const RiskAlerts = () => {
  const [logs, setLogs] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadLogs = async () => {
    const data = await fetchActionLogs();
    if (data && data.logs) {
      setLogs(data.logs);
    }
  };

  useEffect(() => {
    const initLogs = async () => { await loadLogs(); };
    initLogs();
    const interval = setInterval(loadLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleManualTrigger = async (action) => {
    setIsRefreshing(true);
    await triggerAction(action, "model-core-v2");
    await loadLogs();
    setIsRefreshing(false);
  };

  return (
    <div className="glass-panel" style={{ height: '360px', display: 'flex', flexDirection: 'column' }}>
      <div className="top-header" style={{ marginBottom: '16px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldAlert size={20} color="var(--accent-warning)" /> Governance Actions
        </h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn btn-primary" 
            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
            onClick={() => handleManualTrigger('retrain')}
            disabled={isRefreshing}
          >
            Force Retrain
          </button>
          <button 
            className="btn btn-danger"
            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
            onClick={() => handleManualTrigger('halt')}
            disabled={isRefreshing}
          >
            Halt Model
          </button>
        </div>
      </div>
      
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '8px' }}>
        {logs.length === 0 ? (
          <p style={{ textAlign: 'center', marginTop: '60px', color: 'var(--text-secondary)' }}>No actions recorded.</p>
        ) : (
          logs.map((log, idx) => (
            <div key={idx} className="fade-in" style={{ 
              background: 'rgba(255,255,255,0.03)', 
              borderRadius: '8px', 
              padding: '12px',
              borderLeft: log.action === 'halt' ? '3px solid var(--accent-danger)' : '3px solid var(--accent-primary)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontWeight: 600, color: '#fff', textTransform: 'capitalize', fontSize: '0.9rem' }}>
                  {log.action} Triggered
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {new Date(log.timestamp * 1000).toLocaleTimeString()}
                </span>
              </div>
              <p style={{ fontSize: '0.8rem', margin: '4px 0' }}>Model: {log.model_id}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px', fontSize: '0.8rem', color: 'var(--accent-success)' }}>
                <CheckCircle size={14} /> {log.status}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RiskAlerts;
