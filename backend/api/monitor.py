from fastapi import APIRouter
from services.analyzer import generate_mock_telemetry, evaluate_system_status
from models import ModelTelemetry, SystemStatus
from database import get_db_connection

router = APIRouter()

@router.get("/telemetry", response_model=ModelTelemetry)
async def get_telemetry():
    """Fetches current mock telemetry data from SQLite."""
    conn = get_db_connection()
    row = conn.execute('SELECT * FROM telemetry ORDER BY timestamp DESC LIMIT 1').fetchone()
    conn.close()
    
    if not row:
        return generate_mock_telemetry()
        
    return ModelTelemetry(
        timestamp=row["timestamp"],
        data_drift_score=row["data_drift_score"],
        concept_drift_score=row["concept_drift_score"],
        prediction_latency_ms=row["prediction_latency_ms"],
        accuracy_estimate=row["accuracy_estimate"]
    )

@router.get("/status", response_model=SystemStatus)
async def get_status():
    """Evaluates and returns the current system status based on SQLite telemetry."""
    conn = get_db_connection()
    row = conn.execute('SELECT * FROM telemetry ORDER BY timestamp DESC LIMIT 1').fetchone()
    conn.close()
    
    if not row:
        telemetry = generate_mock_telemetry()
    else:
        telemetry = ModelTelemetry(
            timestamp=row["timestamp"],
            data_drift_score=row["data_drift_score"],
            concept_drift_score=row["concept_drift_score"],
            prediction_latency_ms=row["prediction_latency_ms"],
            accuracy_estimate=row["accuracy_estimate"]
        )
        
    return evaluate_system_status(telemetry)
