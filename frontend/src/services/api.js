const API_BASE_URL = 'http://localhost:8000/api';

export const fetchTelemetry = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/monitor/telemetry`);
    if (!response.ok) throw new Error('Failed to fetch telemetry');
    return response.json();
  } catch (error) { console.error("API Error:", error); return null; }
};

export const fetchSystemStatus = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/monitor/status`);
    if (!response.ok) throw new Error('Failed to fetch system status');
    return response.json();
  } catch (error) { console.error("API Error:", error); return null; }
};

export const triggerAction = async (actionType, modelId = "model-core-v2") => {
  try {
    const response = await fetch(`${API_BASE_URL}/actions/trigger`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action_type: actionType, target_model_id: modelId })
    });
    if (!response.ok) throw new Error('Failed to trigger action');
    return response.json();
  } catch (error) { console.error("API Error:", error); return { error: error.message }; }
};

export const fetchActionLogs = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/actions/logs`);
    if (!response.ok) throw new Error('Failed to fetch logs');
    return response.json();
  } catch (error) { console.error("API Error:", error); return { logs: [] }; }
};

export const fetchModels = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/registry`);
    return await response.json();
  } catch (error) { console.error(error); return []; }
};

export const addModel = async (model) => {
  try {
    const response = await fetch(`${API_BASE_URL}/registry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(model)
    });
    return await response.json();
  } catch (error) { console.error(error); return null; }
};

export const updateModel = async (id, model) => {
  try {
    const response = await fetch(`${API_BASE_URL}/registry/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(model)
    });
    return await response.json();
  } catch (error) { console.error(error); return null; }
};

export const deleteModel = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/registry/${id}`, {
      method: 'DELETE'
    });
    return await response.json();
  } catch (error) { console.error(error); return null; }
};

export const fetchPolicy = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/policy`);
    return await response.json();
  } catch (error) { console.error(error); return {}; }
};

export const savePolicy = async (policy) => {
  try {
    const response = await fetch(`${API_BASE_URL}/policy`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(policy)
    });
    return await response.json();
  } catch (error) { console.error(error); return null; }
};
