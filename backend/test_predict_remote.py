from fastapi.testclient import TestClient
import os

from main import app

client = TestClient(app)


class _MockResponse:
    def __init__(self, status_code=200, json_body=None, text=""):
        self.status_code = status_code
        self._json = json_body or {}
        self.text = text

    def json(self):
        return self._json


def test_predict_remote_success(monkeypatch):
    payload = {"commodity": "Rice", "location": "Lagos", "forecast_period": 2}

    # Ensure pipeline URL is set
    monkeypatch.setenv("AZURE_ML_PIPELINE_URL", "https://example.invalid/pipeline")

    # Mock the submit function to return a successful mocked response
    def _fake_submit(url, body, timeout=30):
        assert url == os.environ.get("AZURE_ML_PIPELINE_URL")
        # Basic shape expected by the route
        return _MockResponse(status_code=200, json_body={"runId": "mock-run-123"})

    monkeypatch.setattr("main.submit_pipeline_to_azure", _fake_submit)

    resp = client.post("/predict_remote", json=payload)
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "submitted"
    assert data["azure_status_code"] == 200
    assert "runId" in data["response"]


def test_predict_remote_no_pipeline_url(monkeypatch):
    payload = {"commodity": "Rice", "location": "Lagos", "forecast_period": 1}

    # Unset the pipeline URL
    monkeypatch.delenv("AZURE_ML_PIPELINE_URL", raising=False)

    resp = client.post("/predict_remote", json=payload)
    assert resp.status_code == 400
    assert "not configured" in resp.json()["detail"]


def test_predict_remote_auth_failure(monkeypatch):
    payload = {"commodity": "Rice", "location": "Lagos", "forecast_period": 1}
    monkeypatch.setenv("AZURE_ML_PIPELINE_URL", "https://example.invalid/pipeline")

    def _raise_exc(url, body, timeout=30):
        raise RuntimeError("auth failed")

    monkeypatch.setattr("main.submit_pipeline_to_azure", _raise_exc)

    resp = client.post("/predict_remote", json=payload)
    assert resp.status_code == 500
    assert "Failed to authenticate" in resp.json()["detail"]


def test_predict_remote_bad_response(monkeypatch):
    payload = {"commodity": "Rice", "location": "Lagos", "forecast_period": 1}
    monkeypatch.setenv("AZURE_ML_PIPELINE_URL", "https://example.invalid/pipeline")

    def _bad_resp(url, body, timeout=30):
        return _MockResponse(status_code=400, json_body={"error": "bad request"}, text="bad")

    monkeypatch.setattr("main.submit_pipeline_to_azure", _bad_resp)

    resp = client.post("/predict_remote", json=payload)
    assert resp.status_code == 400
    data = resp.json()
    # FastAPI wraps HTTPException.detail under the 'detail' key
    assert data["detail"]["error"] == "Azure ML pipeline submission failed"
    assert "response" in data["detail"]
