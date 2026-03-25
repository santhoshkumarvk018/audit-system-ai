import time
import random
from models import ModelTelemetry, SystemStatus, RiskLevel

def generate_mock_telemetry() -> ModelTelemetry:
    """Generates mock AI decision baseline behavior metrics"""
    return ModelTelemetry(
        timestamp=time.time(),
        data_drift_score=random.uniform(0.01, 0.4),
        concept_drift_score=random.uniform(0.01, 0.2),
        prediction_latency_ms=random.uniform(40.0, 150.0),
        accuracy_estimate=random.uniform(0.80, 0.99)
    )

def evaluate_system_status(telemetry: ModelTelemetry) -> SystemStatus:
    """Calculates Trust Score and Failure Probability"""
    base_score = 100.0
    
    # Penalties depending on drift and latency
    drift_penalty = (telemetry.data_drift_score + telemetry.concept_drift_score) * 60
    latency_penalty = max(0, (telemetry.prediction_latency_ms - 80) * 0.2)
    accuracy_bonus = (telemetry.accuracy_estimate - 0.75) * 60 # up to ~15 pts bonus
    
    trust_score = base_score - drift_penalty - latency_penalty + accuracy_bonus
    trust_score = max(0.0, min(100.0, trust_score))
    
    # Predictive element: if trust score is dropping and drift is high, high failure probability
    failure_prob = min(1.0, max(0.0, (100 - trust_score) / 100 + (telemetry.data_drift_score)))
    
    if trust_score > 85:
        risk_level = RiskLevel.LOW
        action = None
    elif trust_score > 65:
        risk_level = RiskLevel.MEDIUM
        action = "Monitor closely due to moderate drift"
    elif trust_score > 45:
        risk_level = RiskLevel.HIGH
        action = "Initiate adaptive thresholding and verify data sources"
    else:
        risk_level = RiskLevel.CRITICAL
        action = "Halt automated decision pipeline, trigger full retraining"

    return SystemStatus(
        trust_score=round(trust_score, 2),
        risk_level=risk_level,
        anomaly_detected=trust_score < 50,
        recommended_action=action,
        prediction_failure_prob=round(failure_prob, 2)
    )
