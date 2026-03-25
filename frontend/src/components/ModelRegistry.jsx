import React, { useState, useEffect } from 'react';
import { Database, Activity, Cpu, Edit, Trash2, X, Save } from 'lucide-react';
import { fetchModels, addModel, updateModel, deleteModel } from '../services/api';

const ModelRegistry = () => {
  const [models, setModels] = useState([]);
  const [editingModel, setEditingModel] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  const loadModels = async () => {
    const data = await fetchModels();
    setModels(data);
  };

  useEffect(() => {
    Promise.resolve().then(loadModels);
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (isAdding) {
      await addModel(editingModel);
    } else {
      await updateModel(editingModel.id, editingModel);
    }
    setEditingModel(null);
    setIsAdding(false);
    await loadModels();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to deregister this model?")) {
      await deleteModel(id);
      await loadModels();
    }
  };

  const startEdit = (model) => {
    setEditingModel({ ...model });
    setIsAdding(false);
  };

  const startAdd = () => {
    setEditingModel({
      id: '', name: '', type: 'Random Forest', status: 'Shadow', risk: 'Low', accuracy: '0.0%', drift: 'Stable'
    });
    setIsAdding(true);
  };

  if (editingModel) {
    return (
      <div className="fade-in glass-panel" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
          <h3>{isAdding ? 'Register New Model' : 'Edit Model'}</h3>
          <button className="btn" style={{ background: 'transparent', color: '#fff', border: 'none', cursor: 'pointer' }} onClick={() => { setEditingModel(null); setIsAdding(false); }}><X size={20}/></button>
        </div>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px' }}>Model ID</label>
            <input required disabled={!isAdding} value={editingModel.id} onChange={(e) => setEditingModel({...editingModel, id: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: '#fff' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px' }}>Display Name</label>
            <input required value={editingModel.name} onChange={(e) => setEditingModel({...editingModel, name: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: '#fff' }} />
          </div>
          <div className="grid-2" style={{ gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px' }}>Architecture</label>
              <input required value={editingModel.type} onChange={(e) => setEditingModel({...editingModel, type: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: '#fff' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px' }}>Status</label>
              <select value={editingModel.status} onChange={(e) => setEditingModel({...editingModel, status: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'var(--bg-color)', border: '1px solid var(--border-color)', color: '#fff' }}>
                <option>Production</option><option>Canary</option><option>Shadow</option><option>Offline</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px' }}>Risk Tier</label>
              <select value={editingModel.risk} onChange={(e) => setEditingModel({...editingModel, risk: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'var(--bg-color)', border: '1px solid var(--border-color)', color: '#fff' }}>
                <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px' }}>Baseline Accuracy</label>
              <input required value={editingModel.accuracy} onChange={(e) => setEditingModel({...editingModel, accuracy: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: '#fff' }} />
            </div>
          </div>
          <div style={{ marginTop: '16px', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button type="button" className="btn" style={{ background: 'transparent', color: '#fff', border: '1px solid var(--border-color)' }} onClick={() => { setEditingModel(null); setIsAdding(false); }}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Save size={16} /> Save Model</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="top-header" style={{ marginBottom: '24px' }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={28} color="var(--accent-secondary)" /> Model Registry
          </h2>
          <p>Inventory of all deployed models, endpoints, and shadowing environments</p>
        </div>
        <button className="btn btn-primary" style={{ padding: '10px 16px' }} onClick={startAdd}>+ Register New Model</button>
      </div>

      {models.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}>No models registered.</div>
      ) : (
        <div className="grid-3">
          {models.map(model => (
            <div key={model.id} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Cpu size={20} color="var(--accent-secondary)" />
                </div>
                <span className={`status-badge ${model.risk === 'Low' ? 'low' : model.risk === 'Medium' ? 'medium' : 'high'}`}>{model.status}</span>
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{model.name}</h3>
                <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>ID: {model.id}</p>
              </div>
              
              <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Architecture</span>
                  <span>{model.type}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Baseline Accuracy</span>
                  <span style={{ color: 'var(--accent-success)' }}>{model.accuracy}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Current Drift</span>
                  <span style={{ color: model.drift === 'Minimal' || model.drift === 'Stable' ? 'var(--text-primary)' : 'var(--accent-warning)' }}>{model.drift}</span>
                </div>
              </div>
              
              <div style={{ marginTop: 'auto', display: 'flex', gap: '8px' }}>
                <button className="btn btn-primary" onClick={() => startEdit(model)} style={{ flex: 1, background: 'rgba(255,255,255,0.1)', color: '#fff', boxShadow: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><Edit size={16}/> Edit</button>
                <button className="btn btn-danger" onClick={() => handleDelete(model.id)} style={{ flex: 1, boxShadow: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', background: 'transparent' }}><Trash2 size={16}/> Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ModelRegistry;
