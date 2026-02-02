require('dotenv').config();
const express = require('express');
const cors = require('cors');
const webhookRoutes = require('./routes/webhook');
const evolutionService = require('./services/evolution');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/webhook', webhookRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Create instance on startup
app.get('/setup', async (req, res) => {
  try {
    const result = await evolutionService.createInstance();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get QR Code
app.get('/qrcode', async (req, res) => {
  try {
    const qrcode = await evolutionService.getQRCode();
    res.json(qrcode);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🤖 Bot X1 rodando na porta ${PORT}`);
  console.log(`📱 Acesse /setup para criar instância`);
  console.log(`📷 Acesse /qrcode para obter QR Code`);
});
