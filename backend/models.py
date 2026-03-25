from pydantic import BaseModel
from typing import List, Optional
from enum import Enum

class RiskLevel(str, Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"
    CRITICAL = "Critical"

class ModelTelemetry(BaseModel):
    timestamp: float
    data_drift_score: float
    concept_drift_score: float
    prediction_latency_ms: float
    accuracy_estimate: float

class SystemStatus(BaseModel):
    trust_score: float
    risk_level: RiskLevel
    anomaly_detected: bool
    recommended_action: Optional[str] = None
    prediction_failure_prob: float

class ActionRequest(BaseModel):
    action_type: str
    target_model_id: str
