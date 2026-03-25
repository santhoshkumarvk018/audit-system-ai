from fastapi import APIRouter
from pydantic import BaseModel
from database import get_db_connection

router = APIRouter()

class ModelEntry(BaseModel):
    id: str
    name: str
    type: str
    status: str
    risk: str
    accuracy: str
    drift: str

@router.get("/")
def get_models():
    """Retrieve all models from the registry."""
    conn = get_db_connection()
    rows = conn.execute('SELECT * FROM registry').fetchall()
    conn.close()
    return [dict(row) for row in rows]

@router.post("/")
def add_model(model: ModelEntry):
    """Add a new model to the registry."""
    conn = get_db_connection()
    conn.execute('INSERT INTO registry (id, name, type, status, risk, accuracy, drift) VALUES (?, ?, ?, ?, ?, ?, ?)',
                 (model.id, model.name, model.type, model.status, model.risk, model.accuracy, model.drift))
    conn.commit()
    conn.close()
    return {"message": "Model registered successfully!"}

@router.put("/{model_id}")
def update_model(model_id: str, model: ModelEntry):
    """Update details of an existing model."""
    conn = get_db_connection()
    conn.execute('''
        UPDATE registry 
        SET name=?, type=?, status=?, risk=?, accuracy=?, drift=?
        WHERE id=?
    ''', (model.name, model.type, model.status, model.risk, model.accuracy, model.drift, model_id))
    conn.commit()
    conn.close()
    return {"message": "Model details updated successfully!"}

@router.delete("/{model_id}")
def delete_model(model_id: str):
    """Remove a model from the registry."""
    conn = get_db_connection()
    conn.execute('DELETE FROM registry WHERE id=?', (model_id,))
    conn.commit()
    conn.close()
    return {"message": "Model deregistered successfully!"}
