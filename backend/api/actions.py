from fastapi import APIRouter, HTTPException
from models import ActionRequest
from database import get_db_connection
import time

router = APIRouter()

@router.post("/trigger")
async def trigger_action(request: ActionRequest):
    """Triggers self-healing or governance mechanism manually or automatically."""
    valid_actions = [
        "retrain", 
        "halt", 
        "alert", 
        "adjust_threshold", 
        "rollback"
    ]
    if request.action_type not in valid_actions:
        raise HTTPException(status_code=400, detail="Invalid action type")
    
    timestamp = time.time()
    details = f"Automatically initiated self-healing: {request.action_type}"
    
    conn = get_db_connection()
    conn.execute('INSERT INTO logs (timestamp, action, model_id, status, details) VALUES (?, ?, ?, ?, ?)',
                 (timestamp, request.action_type, request.target_model_id, "Success", details))
    conn.commit()
    conn.close()
    
    log_entry = {
        "timestamp": timestamp,
        "action": request.action_type,
        "model_id": request.target_model_id,
        "status": "Success",
        "details": details
    }
    
    return {"message": f"Action '{request.action_type}' triggered successfully", "log": log_entry}

@router.get("/logs")
async def get_action_logs():
    """Returns the history of governance actions from SQLite."""
    conn = get_db_connection()
    rows = conn.execute('SELECT * FROM logs ORDER BY timestamp DESC LIMIT 50').fetchall()
    conn.close()
    return {"logs": [dict(row) for row in rows]}
