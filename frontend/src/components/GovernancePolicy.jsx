import React, { useState, useEffect } from 'react';
import { Settings, Shield, AlertTriangle, Check } from 'lucide-react';
import { fetchPolicy, savePolicy } from '../services/api';

const GovernancePolicy = () => {
  const [policy, setPolicy] = useState({
    min_trust_score: 70,
    critical_failure_threshold: 50,
    auto_halt: true,
    shadow_retraining: true,
    dynamic_threshold: false
  });
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const loadPolicy = async () => {
      const data = await fetchPolicy();
      if (data && data.min_trust_score !== undefined) {
        setPolicy({
          min_trust_score: data.min_trust_score,
          critical_failure_threshold: data.critical_failure_threshold,
          auto_halt: Boolean(data.auto_halt),
          shadow_retraining: Boolean(data.shadow_retraining),
          dynamic_threshold: Boolean(data.dynamic_threshold)
        });
      }
    };
    loadPolicy();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    await savePolicy(policy);
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleChange = (field, value) => {
    setPolicy(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fade-in">
      <div className="top-header" style={{ marginBottom: '24px' }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Settings size={28} color="var(--accent-warning)" /> Governance Policy
          </h2>
          <p>Configure autonomous self-healing thresholds and risk management rules</p>
        </div>
        <button 
          className="btn btn-primary" 
          onClick={handleSave} 
          disabled={isSaving}
          style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', minWidth: '130px', justifyContent: 'center' }}
        >
          {saved ? <><Check size={18}/> Saved!</> : 'Save Changes'}
        </button>
      </div>

      <div className="grid-2">
        <div className="glass-panel">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <Shield size={20} color="var(--accent-success)" /> Trust Score Enforcement
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Minimum Acceptable Trust Score</label>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <input 
                  type="range" min="0" max="100" 
                  value={policy.min_trust_score} 
                  onChange={(e) => handleChange('min_trust_score', parseInt(e.target.value))}
                  style={{ flex: 1 }} 
                />
                <span style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 12px', borderRadius: '4px', minWidth: '80px', textAlign: 'center' }}>
                  {policy.min_trust_score} / 100
                </span>
              </div>
              <p style={{ fontSize: '0.8rem', marginTop: '8px' }}>If Trust Score drops below {policy.min_trust_score}, medium risk workflow applies.</p>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500 }}>Critical Failure Threshold</label>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <input 
                  type="range" min="0" max="100" 
                  value={policy.critical_failure_threshold} 
                  onChange={(e) => handleChange('critical_failure_threshold', parseInt(e.target.value))}
                  style={{ flex: 1 }} 
                />
                <span style={{ background: 'rgba(255,255,255,0.1)', padding: '4px 12px', borderRadius: '4px', minWidth: '80px', textAlign: 'center' }}>
                  {policy.critical_failure_threshold} / 100
                </span>
              </div>
              <p style={{ fontSize: '0.8rem', marginTop: '8px' }}>If Trust Score drops below {policy.critical_failure_threshold}, critical self-healing (HALT) initiates.</p>
            </div>
          </div>
        </div>

        <div className="glass-panel">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <AlertTriangle size={20} color="var(--accent-warning)" /> Automated Self-Healing Triggers
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <div>
                <div style={{ fontWeight: 500 }}>Auto-Halt Production Model</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Immediately suspends the API endpoint</div>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={policy.auto_halt} onChange={(e) => handleChange('auto_halt', e.target.checked)} />
                <span className="slider"></span>
              </label>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <div>
                <div style={{ fontWeight: 500 }}>Initiate Shadow Retraining</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Spins up GPU compute for backfill data</div>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={policy.shadow_retraining} onChange={(e) => handleChange('shadow_retraining', e.target.checked)} />
                <span className="slider"></span>
              </label>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <div>
                <div style={{ fontWeight: 500 }}>Dynamic Threshold Adjustment</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Lower prediction recall gracefully</div>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={policy.dynamic_threshold} onChange={(e) => handleChange('dynamic_threshold', e.target.checked)} />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovernancePolicy;
