# Autonomous Predictive AI Governance and Self-Healing Decision Assurance System

This project is a real-time monitoring and auditing system for AI models. It provides a premium dashboard that tracks data drift, concept drift, and overall decision reliability (Trust Score) based on simulated backend metrics.

## Architecture

- **Backend**: Python FastAPI delivering simulated operational metrics and continuous risk assessments. Includes logic for predictive failure analysis and endpoint triggers for self-healing actions.
- **Frontend**: React (Vite) application integrating Recharts for dynamic visual intelligence. Features a premium "glassmorphism" aesthetic with dark mode styling and dynamic governance actions.

## Getting Started

### 1. Launch the Backend

Navigate to the `backend` folder, set up your Python environment, and start the FastAPI server:

```bash
cd backend
python -m venv venv

# On Windows:
.\venv\Scripts\activate
# On Mac/Linux:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload
```

The backend API will run on `http://localhost:8000`.

### 2. Launch the Frontend

In a separate terminal, navigate to the `frontend` folder to install dependencies and start the React dev server:

```bash
cd frontend
npm install
npm run dev
```

The dashboard will run on `http://localhost:5173`. Open this URL in your web browser to view your Autonomous Risk Intelligence interface.
