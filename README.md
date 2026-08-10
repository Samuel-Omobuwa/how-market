<<<<<<< HEAD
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
=======
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
>>>>>>> 5255d5a (Initial commit from Create Next App)
