import React, { useState, useEffect } from 'react';
import { fetchTelemetry } from '../services/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Activity } from 'lucide-react';

const DriftMonitor = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const telemetry = await fetchTelemetry();
      if (telemetry) {
        const timeLabel = new Date(telemetry.timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        setData(prev => {
          const newData = [...prev, {
            time: timeLabel,
            dataDrift: telemetry.data_drift_score,
            conceptDrift: telemetry.concept_drift_score
          }];
          return newData.slice(-15); // Keep last 15 points
        });
      }
    };
    
    loadData();
    const interval = setInterval(loadData, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel" style={{ height: '360px' }}>
      <div className="top-header" style={{ marginBottom: '20px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={20} color="var(--accent-primary)" /> Model Drift Analysis
        </h3>
      </div>
      
      <div style={{ width: '100%', height: '260px' }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickMargin={10} />
            <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 1]} tickMargin={10} />
            <Tooltip 
              contentStyle={{ background: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend wrapperStyle={{ paddingTop: '10px' }} />
            <Line type="monotone" name="Data Drift (X)" dataKey="dataDrift" stroke="var(--accent-primary)" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
            <Line type="monotone" name="Concept Drift (Y)" dataKey="conceptDrift" stroke="var(--accent-secondary)" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DriftMonitor;
