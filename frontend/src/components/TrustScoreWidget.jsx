import React, { useState, useEffect } from 'react';
import { fetchSystemStatus } from '../services/api';
import { Activity, ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react';

const TrustScoreWidget = () => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchSystemStatus();
      if (data) {
        setStatus(data);
      }
      setLoading(false);
    };

    loadData();
    const interval = setInterval(loadData, 2500);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="glass-panel" style={{ height: '240px' }}><p>Loading AI Trust Telemetry...</p></div>;
  if (!status) return <div className="glass-panel"><p>API Connection Failed</p></div>;

  const { trust_score, risk_level, anomaly_detected, prediction_failure_prob } = status;

  let Icon = ShieldCheck;
  let scoreColor = "var(--accent-success)";
  if (trust_score < 70) {
    Icon = AlertTriangle;
    scoreColor = "var(--accent-warning)";
  }
  if (trust_score < 50) {
    Icon = ShieldAlert;
    scoreColor = "var(--accent-danger)";
  }

  return (
    <div className="glass-panel">
      <div className="top-header">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={20} color={scoreColor} /> AI Trust Score
        </h3>
        <span className={`status-badge ${risk_level.toLowerCase()}`}>{risk_level} Risk</span>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '20px' }}>
        <div>
          <div className="value-large" style={{ color: anomaly_detected ? 'var(--accent-danger)' : 'white' }}>
            {trust_score.toFixed(1)}<span style={{ fontSize: '1.5rem', opacity: 0.6 }}>/100</span>
          </div>
          <p style={{ marginTop: '5px' }}>Overall System Reliability</p>
        </div>
        
        <div style={{ textAlign: 'right' }}>
          <p style={{ marginBottom: '4px', fontSize: '0.9rem' }}>Failure Probability</p>
          <div style={{ fontSize: '1.5rem', fontWeight: 600, color: (prediction_failure_prob > 0.4) ? 'var(--accent-danger)' : 'var(--text-primary)' }}>
            {(prediction_failure_prob * 100).toFixed(1)}%
          </div>
        </div>
      </div>

      {anomaly_detected && (
        <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(239, 68, 68, 0.15)', borderRadius: '8px', borderLeft: '3px solid var(--accent-danger)' }}>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <AlertTriangle size={18} color="var(--accent-danger)" />
            <span style={{ fontSize: '0.9rem', color: '#ffb3b3' }}>Anomaly detected in prediction behavior. Review model telemetry.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrustScoreWidget;
