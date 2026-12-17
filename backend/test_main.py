from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

def test_get_commodities():
    response = client.get("/commodities")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0
    # Dynamic check: verify at least one common grain or egg is present
    assert any(any(k in item for k in ["Rice", "Beans", "Garri", "Yam", "Egg"]) for item in data)

def test_get_locations():
    response = client.get("/locations")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert "Lagos" in data
    assert "Kano" in data

def test_predict_price_success():
    # Fetch a valid commodity dynamically
    comm_resp = client.get("/commodities")
    assert comm_resp.status_code == 200
    commodities = comm_resp.json()
    assert len(commodities) > 0
    test_commodity = commodities[0]

    payload = {
        "commodity": test_commodity,
        "location": "Lagos",
        "forecast_period": 3
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["commodity"] == test_commodity
    assert data["location"] == "Lagos"
    assert "latest_price" in data
    assert "predicted_price" in data
    assert "percentage_change" in data
    assert isinstance(data["chart_data"], list)
    assert len(data["chart_data"]) == 15 # 12 historical + 3 forecast

def test_predict_price_invalid_commodity():
    payload = {
        "commodity": "UnknownFoodItemThatDoesNotExist",
        "location": "Lagos",
        "forecast_period": 3
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 400
    assert "Unsupported commodity" in response.json()["detail"]

def test_predict_price_invalid_location():
    # Fetch a valid commodity dynamically
    comm_resp = client.get("/commodities")
    test_commodity = comm_resp.json()[0]

    payload = {
        "commodity": test_commodity,
        "location": "UnknownCity",
        "forecast_period": 3
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 400
    assert "Unsupported location" in response.json()["detail"]

def test_predict_price_invalid_period():
    # Fetch a valid commodity dynamically
    comm_resp = client.get("/commodities")
    test_commodity = comm_resp.json()[0]

    payload = {
        "commodity": test_commodity,
        "location": "Lagos",
        "forecast_period": 13 # max is 12
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 422 # Pydantic validation error
