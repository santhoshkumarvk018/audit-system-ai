import sqlite3
import os

DB_FILE = os.path.join(os.path.dirname(__file__), "audit.db")

def init_db():
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS telemetry (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp REAL,
            data_drift_score REAL,
            concept_drift_score REAL,
            prediction_latency_ms REAL,
            accuracy_estimate REAL
        )
    ''')
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp REAL,
            action TEXT,
            model_id TEXT,
            status TEXT,
            details TEXT
        )
    ''')
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS registry (
            id TEXT PRIMARY KEY,
            name TEXT,
            type TEXT,
            status TEXT,
            risk TEXT,
            accuracy TEXT,
            drift TEXT
        )
    ''')
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS policy (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            min_trust_score INTEGER,
            critical_failure_threshold INTEGER,
            auto_halt BOOLEAN,
            shadow_retraining BOOLEAN,
            dynamic_threshold BOOLEAN
        )
    ''')
    
    # Seed default models
    cursor.execute('SELECT COUNT(*) FROM registry')
    if cursor.fetchone()[0] == 0:
        default_models = [
            ('model-core-v2', 'Credit Approval Engine', 'Random Forest', 'Production', 'Low', '94.2%', 'Minimal'),
            ('nlp-risk-v1', 'Risk Assessment NLP', 'Transformer', 'Canary', 'Medium', '88.7%', 'Moderate'),
            ('cv-fraud-v3', 'Fraud Detection Vision', 'CNN', 'Shadow', 'Low', '98.1%', 'Stable')
        ]
        cursor.executemany('INSERT INTO registry VALUES (?, ?, ?, ?, ?, ?, ?)', default_models)
        
    # Seed default policy
    cursor.execute('SELECT COUNT(*) FROM policy')
    if cursor.fetchone()[0] == 0:
        cursor.execute('INSERT INTO policy (min_trust_score, critical_failure_threshold, auto_halt, shadow_retraining, dynamic_threshold) VALUES (?, ?, ?, ?, ?)', (70, 50, True, True, False))

    conn.commit()
    conn.close()

def get_db_connection():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn
