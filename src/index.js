import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Device Info POST endpoint
app.post('/api/device/info', (req, res) => {
  const { deviceId, deviceName, deviceType } = req.body;

  // Simple validation
  if (!deviceId || !deviceName || !deviceType) {
    return res.status(400).json({
      success: false,
      message: 'Missing required device identification fields (deviceId, deviceName, deviceType).'
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Device info received successfully',
    data: {
      ...req.body,
      receivedAt: new Date().toISOString()
    }
  });
});

// Start the server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API Endpoint: http://localhost:${PORT}/api/device/info`);
});

