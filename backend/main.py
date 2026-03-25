from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import asyncio
from api import monitor, actions, registry, policy
from database import init_db, get_db_connection
from services.analyzer import generate_mock_telemetry

app = FastAPI(
    title="AI Decision Audit & Risk Intelligence API",
    description="Backend for continuous AI auditing and self-healing governance",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(monitor.router, prefix="/api/monitor", tags=["Monitoring"])
app.include_router(actions.router, prefix="/api/actions", tags=["Actions"])
app.include_router(registry.router, prefix="/api/registry", tags=["Registry"])
app.include_router(policy.router, prefix="/api/policy", tags=["Policy"])

# Background task for persistent SQLite telemetry
async def run_telemetry_generator():
    while True:
        telemetry = generate_mock_telemetry()
        conn = get_db_connection()
        conn.execute('''
            INSERT INTO telemetry (timestamp, data_drift_score, concept_drift_score, prediction_latency_ms, accuracy_estimate)
            VALUES (?, ?, ?, ?, ?)
        ''', (telemetry.timestamp, telemetry.data_drift_score, telemetry.concept_drift_score, telemetry.prediction_latency_ms, telemetry.accuracy_estimate))
        conn.commit()
        conn.close()
        await asyncio.sleep(2.5)

@app.on_event("startup")
async def startup_event():
    init_db()
    asyncio.create_task(run_telemetry_generator())

@app.get("/")
def root():
    return {"message": "AI Decision Audit API is online with full SQLite DB"}
