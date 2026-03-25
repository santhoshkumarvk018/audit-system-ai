from fastapi import APIRouter
from pydantic import BaseModel
from database import get_db_connection

router = APIRouter()

class PolicyConfig(BaseModel):
    min_trust_score: int
    critical_failure_threshold: int
    auto_halt: bool
    shadow_retraining: bool
    dynamic_threshold: bool

@router.get("/")
def get_policy():
    """Fetch the active governance policy settings."""
    conn = get_db_connection()
    row = conn.execute('SELECT * FROM policy ORDER BY id DESC LIMIT 1').fetchone()
    conn.close()
    return dict(row) if row else {}

@router.post("/")
def save_policy(policy: PolicyConfig):
    """Save explicit new governance policy thresholds."""
    conn = get_db_connection()
    conn.execute('''
        INSERT INTO policy (min_trust_score, critical_failure_threshold, auto_halt, shadow_retraining, dynamic_threshold)
        VALUES (?, ?, ?, ?, ?)
    ''', (policy.min_trust_score, policy.critical_failure_threshold, policy.auto_halt, policy.shadow_retraining, policy.dynamic_threshold))
    conn.commit()
    conn.close()
    return {"message": "Policy mapped and securely saved to strict governance rules."}
