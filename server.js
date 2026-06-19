import express from 'express';

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 8080;
const APP_NAME = process.env.APP_NAME || 'quickbooks-hubspot-sync';

app.get('/health', (req, res) => {
  res.json({
    ok: true,
    service: APP_NAME,
    message: 'Service is healthy.',
    timestamp: new Date().toISOString(),
  });
});

app.get('/', (req, res) => {
  res.json({
    ok: true,
    service: APP_NAME,
    message: 'QuickBooks HubSpot sync backend shell is running.',
  });
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} listening on port ${PORT}`);
});
