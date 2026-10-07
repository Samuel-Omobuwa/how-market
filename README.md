# How Market? — Nigerian Food Price Forecasting Web App

How Market? is a web application designed to help consumers, small businesses, and learners inspect recent historical food prices and view future price forecasts for Nigerian commodities.

## Repository Architecture

This project is structured as a monorepo:
- **[`/frontend`](file:///c:/Users/PC/Desktop/How_market_app/frontend)**: Next.js + TypeScript + Tailwind CSS (v4) user interface. Includes:
  - **Landing Page** (`/`): A marketing landing page featuring a responsive `LandingVideo` player.
  - **Dashboard** (`/dashboard`): An interactive workspace with commodity, location, and period selectors, a `PriceChart` line visualization (using Recharts), and model metrics panel.
  - **Auth Placeholders** (`/login`, `/signup`): Route templates for future user management.
- **[`/backend`](file:///c:/Users/PC/Desktop/How_market_app/backend)**: FastAPI + Python REST API which serves data to the frontend and acts as an integration gateway to deployed machine learning models.
- **[`/ml`](file:///c:/Users/PC/Desktop/How_market_app/ml)**: Folder reserved for offline modeling documentation and files.

---

## Dataset Integration

The application integrates with the local spreadsheet **[`selected food table May 26.xlsx`](file:///c:/Users/PC/Desktop/How_market_app/selected%20food%20table%20May%2026.xlsx)** to align with real-world market intelligence:
- **Dynamic Commodities**: The backend reads the `Item Label` column from the spreadsheet on startup, dynamically populating the commodity list (supporting 40+ items including eggs, beans, beef, and bread).
- **Accurate Base Prices**: Current prices on the dashboard are initialized using the actual recorded market averages for May 2026 from the spreadsheet.

---

## ML API Integration

The backend is configured to support two modes of model inference via environment variables:

1. **Remote Deployed ML API (Recommended)**
   Set `DEPLOYED_ML_API_URL` in your `.env` file to forward prediction requests to your custom deployed model API. The backend will consume predictions from this URL.
   ```env
   DEPLOYED_ML_API_URL=https://<your-model-api-endpoint>/predict
   ```

2. **Azure ML Pipeline Endpoint**
   The backend provides a `/predict_remote` route to trigger an Azure ML Pipeline run. It secures connection parameters and authenticates using `DefaultAzureCredential` (supporting Managed Identity and developer CLI login).
   - Configure access parameters in `backend/.env` (see `backend/.env.example`).
   - Refer to **[`backend/AZURE_SETUP.md`](file:///c:/Users/PC/Desktop/How_market_app/backend/AZURE_SETUP.md)** for detailed environment setup.

---

## Setup and Running

### Prerequisites
- Python 3.10+ (Tested on Python 3.14.3)
- Node.js 18+

### Backend Setup
1. Create a virtual environment and activate it:
   ```bash
   cd backend
   python -m venv .venv
   # Windows (PowerShell)
   .venv\Scripts\activate
   # macOS/Linux
   source .venv/bin/activate
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Create a `.env` file in the `backend/` folder:
   ```env
   DEPLOYED_ML_API_URL=
   AZURE_ML_PIPELINE_URL=
   ```
4. Run the FastAPI development server:
   ```bash
   uvicorn main:app --reload
   ```
   The API will be available at `http://127.0.0.1:8000`. Open `http://127.0.0.1:8000/docs` to view the interactive Swagger API documentation.

5. Run unit tests to verify:
   ```bash
   pytest
   ```

### Frontend Setup
1. Install node dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Run the Next.js development server:
   ```bash
   npm run dev
   ```
   The web dashboard will be available at `http://localhost:3000`.
