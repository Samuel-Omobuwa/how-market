from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import math
import random
from typing import List, Dict, Any
from datetime import datetime, timedelta
import os
import json

# Optional: load environment variables from a .env file in development (optional dependency)
try:
    from dotenv import load_dotenv
    load_dotenv()
except Exception:
    # dotenv is optional in production environments where environment variables
    # are provided by the host (e.g., container, cloud). Continue without it.
    pass

try:
    import requests
except Exception:
    requests = None
from fastapi import status
try:
    from azure.identity import DefaultAzureCredential
except Exception:
    DefaultAzureCredential = None

app = FastAPI(
    title="How Market? API",
    description="Nigerian food-price forecasting REST API",
    version="1.0.0"
)

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, configure this properly
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Supported locations
LOCATIONS = ["Lagos", "Kano", "Abuja", "Ibadan", "Port Harcourt"]

# Default base prices for (commodity, location) to make numbers look authentic if Excel is missing
BASE_PRICES = {
    ("Rice", "Lagos"): 2500,
    ("Rice", "Kano"): 2100,
    ("Rice", "Abuja"): 2600,
    ("Rice", "Ibadan"): 2350,
    ("Rice", "Port Harcourt"): 2700,
    
    ("Beans", "Lagos"): 2200,
    ("Beans", "Kano"): 1700,
    ("Beans", "Abuja"): 2300,
    ("Beans", "Ibadan"): 2000,
    ("Beans", "Port Harcourt"): 2400,
    
    ("Garri", "Lagos"): 1400,
    ("Garri", "Kano"): 1200,
    ("Garri", "Abuja"): 1500,
    ("Garri", "Ibadan"): 1100,
    ("Garri", "Port Harcourt"): 1600,
    
    ("Yam", "Lagos"): 3000,
    ("Yam", "Kano"): 2200,
    ("Yam", "Abuja"): 3200,
    ("Yam", "Ibadan"): 2600,
    ("Yam", "Port Harcourt"): 3400,
    
    ("Maize", "Lagos"): 1000,
    ("Maize", "Kano"): 750,
    ("Maize", "Abuja"): 1100,
    ("Maize", "Ibadan"): 900,
    ("Maize", "Port Harcourt"): 1150,
}

# Dynamic Excel loading variables
EXCEL_COMMODITIES = []
EXCEL_PRICES = {}

def load_data_from_excel():
    global EXCEL_COMMODITIES, EXCEL_PRICES
    # The Excel file is located in the workspace root directory (one level up from backend)
    excel_path = os.path.join(os.path.dirname(__file__), "..", "selected food table May 26.xlsx")
    if os.path.exists(excel_path):
        try:
            import pandas as pd
            df = pd.read_excel(excel_path, sheet_name=0)
            if "Item Label" in df.columns:
                # Clean labels (strip whitespace)
                labels = [str(val).strip() for val in df["Item Label"].dropna().unique()]
                EXCEL_COMMODITIES = sorted(labels)
                
                # Load prices
                for _, row in df.iterrows():
                    item = str(row["Item Label"]).strip()
                    val = row.get("Average of May-26")
                    if pd.isna(val):
                        val = row.get("Average of April-26")
                    if pd.isna(val):
                        val = row.get("Average of May-25")
                    if not pd.isna(val):
                        EXCEL_PRICES[item] = float(val)
                print(f"Successfully loaded {len(EXCEL_COMMODITIES)} commodities and base prices from Excel.")
                return
        except Exception as e:
            print(f"Error loading commodities from Excel file: {e}")
    else:
        print(f"Excel file not found at path: {excel_path}. Using hard-coded fallback commodities.")

load_data_from_excel()

# Setup COMMODITIES
COMMODITIES = EXCEL_COMMODITIES if EXCEL_COMMODITIES else ["Rice", "Beans", "Garri", "Yam", "Maize"]

class PredictRequest(BaseModel):
    commodity: str = Field(..., json_schema_extra={"example": "Rice"})
    location: str = Field(..., json_schema_extra={"example": "Lagos"})
    forecast_period: int = Field(..., ge=1, le=12, description="Forecast period in months", json_schema_extra={"example": 3})

class ChartDataPoint(BaseModel):
    date: str
    price: float
    type: str # 'historical' or 'forecast'

class PredictResponse(BaseModel):
    commodity: str
    location: str
    latest_price: float
    predicted_price: float
    percentage_change: float
    chart_data: List[ChartDataPoint]

def generate_price(commodity: str, location: str, months_ago: int) -> float:
    """
    Generates a realistic historical/forecasted price with inflation (trend) and seasonality.
    - Inflation: ~2.5% monthly increase (~34% annual)
    - Seasonality: peaks around June/July (pre-harvest scarcity), dips in October/November (harvest)
    """
    # Lookup base price in EXCEL_PRICES first
    if commodity in EXCEL_PRICES:
        base = EXCEL_PRICES[commodity]
        # Adjust base price dynamically based on location to represent regional variation
        if location == "Kano":
            base = base * 0.82
        elif location in ("Lagos", "Abuja", "Port Harcourt"):
            base = base * 1.12
    else:
        base = BASE_PRICES.get((commodity, location), 1500)
    
    # 2.5% compounding monthly inflation back in time
    # if months_ago is positive, it's in the past (lower price)
    # if months_ago is negative, it's in the future (higher price)
    inflation_factor = math.pow(1.025, -months_ago)
    
    # Current date offset
    now = datetime.now()
    target_date = now - timedelta(days=30 * months_ago)
    month = target_date.month
    
    # Seasonality factor: Peak in June (month 6, +8%), lowest in November (month 11, -8%)
    # Using cosine wave shifted to peak at month 6
    seasonality = 0.08 * math.cos(2 * math.pi * (month - 6) / 12)
    
    # Random noise (keep it stable across calls by using a seed based on parameters to keep it deterministic)
    seed_val = hash(f"{commodity}-{location}-{months_ago}") % 10000
    random.seed(seed_val)
    noise = random.uniform(-0.02, 0.02)
    
    raw_price = base * inflation_factor * (1 + seasonality + noise)
    return round(raw_price, 2)

@app.get("/health")
def health_check():
    return {"status": "ok", "timestamp": datetime.now().isoformat()}

@app.get("/commodities")
def get_commodities():
    return COMMODITIES

@app.get("/locations")
def get_locations():
    return LOCATIONS

@app.post("/predict", response_model=PredictResponse)
def predict_price(request: PredictRequest):
    if request.commodity not in COMMODITIES:
        raise HTTPException(status_code=400, detail=f"Unsupported commodity: {request.commodity}. Supported: {COMMODITIES[:5]}...")
    if request.location not in LOCATIONS:
        raise HTTPException(status_code=400, detail=f"Unsupported location: {request.location}. Supported: {LOCATIONS}")
    
    # 1. Integrate Remote Deployed ML API if DEPLOYED_ML_API_URL is configured
    ml_api_url = os.getenv("DEPLOYED_ML_API_URL")
    if ml_api_url:
        if requests is None:
            raise HTTPException(status_code=500, detail="requests library not available to query remote ML API")
        try:
            payload = {
                "commodity": request.commodity,
                "location": request.location,
                "forecast_period": request.forecast_period
            }
            resp = requests.post(ml_api_url, json=payload, timeout=10)
            if resp.status_code == 200:
                data = resp.json()
                # Ensure the schema structure matches our expected output
                return PredictResponse(**data)
            else:
                raise HTTPException(
                    status_code=resp.status_code, 
                    detail=f"Deployed ML API returned error: {resp.text}"
                )
        except Exception as e:
            if isinstance(e, HTTPException):
                raise e
            raise HTTPException(
                status_code=502, 
                detail=f"Failed to fetch predictions from deployed ML API at {ml_api_url}: {str(e)}"
            )

    # 2. Fallback to Local Simulated Forecasting Model
    # Generate 12 months of historical data (months_ago: 11 down to 0)
    chart_data = []
    now = datetime.now()
    
    for i in range(11, -1, -1):
        p_date = now - timedelta(days=30 * i)
        price = generate_price(request.commodity, request.location, i)
        chart_data.append(ChartDataPoint(
            date=p_date.strftime("%b %Y"),
            price=price,
            type="historical"
        ))
        
    latest_price = chart_data[-1].price
    
    # Generate forecast data (months_ago: -1 down to -forecast_period)
    forecasted_price = latest_price
    for i in range(1, request.forecast_period + 1):
        f_date = now + timedelta(days=30 * i)
        # months_ago is negative for future
        price = generate_price(request.commodity, request.location, -i)
        chart_data.append(ChartDataPoint(
            date=f_date.strftime("%b %Y"),
            price=price,
            type="forecast"
        ))
        if i == request.forecast_period:
            predicted_price = price
            
    pct_change = round(((predicted_price - latest_price) / latest_price) * 100, 2)
    
    return PredictResponse(
        commodity=request.commodity,
        location=request.location,
        latest_price=latest_price,
        predicted_price=predicted_price,
        percentage_change=pct_change,
        chart_data=chart_data
    )


def _get_azure_token(scope: str = "https://management.azure.com/.default") -> str:
    """
    Obtain an Azure AD token using DefaultAzureCredential. Returns the access token string.
    Caller should handle when DefaultAzureCredential is unavailable or fails.
    """
    if DefaultAzureCredential is None:
        raise RuntimeError("azure-identity not available; install azure-identity to use Azure ML submission")

    cred = DefaultAzureCredential()
    token = cred.get_token(scope)
    return token.token


def submit_pipeline_to_azure(pipeline_url: str, body: Dict[str, Any], timeout: int = 30) -> requests.Response:
    """
    Submit a pipeline run to Azure ML Pipeline endpoint.
    - `pipeline_url` should come from environment variable `AZURE_ML_PIPELINE_URL`.
    - Uses DefaultAzureCredential to obtain an access token for `https://management.azure.com/`.
    Returns the requests.Response from the POST.
    """
    if not pipeline_url:
        raise ValueError("Pipeline URL not configured. Set AZURE_ML_PIPELINE_URL environment variable.")

    if requests is None:
        raise RuntimeError("'requests' package is not installed in the environment; cannot submit to Azure ML endpoint")

    token = _get_azure_token()
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }

    resp = requests.post(pipeline_url, headers=headers, json=body, timeout=timeout)
    return resp


@app.post("/predict_remote")
def predict_price_remote(request: PredictRequest):
    """
    Submit the prediction request to an Azure ML Pipeline endpoint.
    """
    pipeline_url = os.getenv("AZURE_ML_PIPELINE_URL")
    if not pipeline_url:
        raise HTTPException(status_code=400, detail="Remote pipeline URL not configured. Set AZURE_ML_PIPELINE_URL environment variable.")

    payload = {
        "inputs": {
            "commodity": request.commodity,
            "location": request.location,
            "forecast_period": request.forecast_period
        }
    }

    try:
        resp = submit_pipeline_to_azure(pipeline_url, payload)
    except Exception:
        raise HTTPException(status_code=500, detail="Failed to authenticate or submit to Azure ML endpoint. Ensure credentials and AZURE_ML_PIPELINE_URL are configured.")

    try:
        content = resp.json()
    except Exception:
        content = {"status_text": resp.text}

    if resp.status_code >= 400:
        raise HTTPException(status_code=resp.status_code, detail={"error": "Azure ML pipeline submission failed", "response": content})

    return {"status": "submitted", "azure_status_code": resp.status_code, "response": content}

@app.get("/historical")
def get_historical_data(commodity: str, location: str):
    if commodity not in COMMODITIES or location not in LOCATIONS:
        raise HTTPException(status_code=400, detail="Invalid commodity or location")
        
    chart_data = []
    now = datetime.now()
    for i in range(11, -1, -1):
        p_date = now - timedelta(days=30 * i)
        price = generate_price(commodity, location, i)
        chart_data.append({
            "date": p_date.strftime("%b %Y"),
            "price": price,
            "type": "historical"
        })
    return chart_data
