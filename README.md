# How Market? — Nigerian Food Price Forecasting Web App

How Market? is a web application designed to help consumers, small businesses, and learners inspect recent historical food prices and view future price forecasts for Nigerian commodities.

## Repository Architecture

This project is structured as a monorepo:

- **`frontend/`**: Next.js + TypeScript + Tailwind CSS user interface.
- **`backend/`**: FastAPI + Python REST API and Azure ML integration.
- **`ml/`**: Reserved for offline modeling documentation and files.

## Dataset Integration

The backend reads the local spreadsheet `selected food table May 26.xlsx` at startup and uses it to populate commodity names and base prices.

## ML API Integration

The backend supports two prediction modes:

1. `DEPLOYED_ML_API_URL` for a real-time deployed inference endpoint.
2. `AZURE_ML_PIPELINE_URL` for submitting an Azure ML pipeline run through `/predict_remote`.

## Setup and Running

### Backend

```bash
cd backend
source .venv/Scripts/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The API is available at `http://127.0.0.1:8000`, with interactive docs at `http://127.0.0.1:8000/docs`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The dashboard is available at `http://localhost:3000`.
