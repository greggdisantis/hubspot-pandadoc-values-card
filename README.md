# quickbooks-hubspot-sync

Backend shell for a QuickBooks + HubSpot integration. The app will eventually create QuickBooks customers and QuickBooks jobs from HubSpot records.

## Current status

This repository currently contains only the initial Node.js / Express backend shell. It does not implement QuickBooks, HubSpot, or Firestore business logic yet.

## Runtime

- Node.js 20
- Express
- ES modules
- Cloud Run-compatible port binding using `process.env.PORT || 8080`

## How to run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the example environment file if you need local overrides:

   ```bash
   cp .env.example .env
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. Open one of the shell endpoints:

   ```bash
   curl http://localhost:8080/
   curl http://localhost:8080/health
   ```

## Configuration

`.env.example` lists placeholder variable names only. Do not commit a real `.env` file.

Real secrets must never be committed, including:

- QuickBooks credentials
- HubSpot tokens
- Firebase service account JSON
- Any other production secret values

## HubSpot Deal / Job naming reminder

In the DOS HubSpot portal, the UI displays records as “Jobs,” but they are native HubSpot Deal records technically. Build HubSpot code and API calls against native Deal terminology, not a custom Job object:

- HubSpot object type: `deals`
- Record ID: `hs_object_id`
- Job/Deal name property: `dealname`
- Job/Deal stage property: `dealstage`
