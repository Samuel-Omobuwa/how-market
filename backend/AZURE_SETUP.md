# Azure ML Pipeline - Setup and Local Development

This document explains how to configure access to an Azure Machine Learning Pipeline endpoint from the backend service.

## Overview

The backend provides a `/predict_remote` route that forwards prediction requests to an Azure ML Pipeline endpoint. For security, the code expects the pipeline URL to be supplied via the `AZURE_ML_PIPELINE_URL` environment variable and uses `DefaultAzureCredential` for authentication.

Do not store secrets in source control. Use managed identities or Azure Key Vault in production.

## Prerequisites

- Python virtual environment activated for the `backend` folder.
- `pip install -r requirements.txt` (see `backend/requirements.txt`).
- Azure CLI (`az`) installed for local developer authentication, or a service principal/managed identity for automated environments.

## Authentication Options

1. Managed Identity (recommended for Azure hosts)
   - Assign a managed identity to the VM/VMSS/App Service/Function and grant it the appropriate role to invoke the ML pipeline.
   - `DefaultAzureCredential` will automatically use the managed identity when running in Azure.

2. Service Principal (CI/CD or non-interactive)
   - Create a service principal and give it least-privilege access to the workspace.
   - Provide `AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, and `AZURE_CLIENT_SECRET` as environment variables in your deployment pipeline or host.
   - `DefaultAzureCredential` will pick these up when present.

3. Developer (local)
   - Run `az login` to authenticate locally; `DefaultAzureCredential` will use the Azure CLI credential.

## Environment Variables

Use the provided `.env.example` as a starting point. Create a local `.env` (do not commit) or set the variables in your host environment.

- `AZURE_ML_PIPELINE_URL` — Pipeline endpoint URL. Example shape (do NOT commit your real URL, store it externally):
  - `https://<region>.api.azureml.ms/.../PipelineRuns/PipelineEndpointSubmit/Id/<your-run-id>`

Optional for service principal flows:

- `AZURE_CLIENT_ID`
- `AZURE_TENANT_ID`
- `AZURE_CLIENT_SECRET`

## Local test (developer)

1. Install deps and activate venv:

```bash
python -m venv .venv
source .venv/Scripts/activate
pip install -r backend/requirements.txt
```

2. Set `AZURE_ML_PIPELINE_URL` locally (bash example):

```bash
export AZURE_ML_PIPELINE_URL="https://<your-pipeline-endpoint>"
az login
```

Windows PowerShell example:

```powershell
$env:AZURE_ML_PIPELINE_URL = "https://<your-pipeline-endpoint>"
az login
```

3. Start the FastAPI app in the `backend` folder:

```bash
uvicorn main:app --reload
```

4. Submit a test request to the local `predict_remote` route:

```bash
curl -X POST "http://localhost:8000/predict_remote" \
  -H "Content-Type: application/json" \
  -d '{"commodity":"Rice","location":"Lagos","forecast_period":3}'
```

If authentication and the pipeline URL are configured correctly, the backend will forward the request to Azure ML and return the pipeline submission response.

## Security best practices

- Never commit `.env` files or secrets into source control.
- Prefer managed identities for production deployments in Azure.
- For CI/CD, use secure secret storage (Azure DevOps variable groups, GitHub Actions secrets, or Azure Key Vault).
- Log only non-sensitive information. Avoid echoing tokens, client secrets, or full endpoint URLs in logs.

## Troubleshooting

- If you see authentication errors, confirm `az login` (developer) or service principal env vars are correct.
- For managed identity errors, confirm the host has an identity assigned and appropriate role permissions.
- If `DefaultAzureCredential` is not available, ensure `azure-identity` is installed in your environment.
