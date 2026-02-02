const express = require('express');
const router = express.Router();
const flowService = require('../services/flow');

// Receber webhooks da Evolution API
router.post('/', async (req, res) => {
    try {
        const { event, data } = req.body;

        console.log('📩 Webhook recebido:', event);

        // Processar apenas mensagens recebidas
        if (event === 'messages.upsert') {
            const message = data;

            // Ignorar mensagens enviadas por nós
            if (message.key.fromMe) {
                return res.json({ status: 'ignored', reason: 'own message' });
            }

            // Extrair número e texto
            const phoneNumber = message.key.remoteJid.replace('@s.whatsapp.net', '');
            const messageText = message.message?.conversation ||
                message.message?.extendedTextMessage?.text ||
                '';

            if (messageText) {
                console.log(`📱 Mensagem de ${phoneNumber}: ${messageText}`);
                await flowService.processMessage(phoneNumber, messageText);
            }
        }

        // Atualização de conexão
        if (event === 'connection.update') {
            console.log('🔌 Status da conexão:', data.state);
        }

        res.json({ status: 'ok' });
    } catch (error) {
        console.error('❌ Erro no webhook:', error);
        res.status(500).json({ error: error.message });
    }
});

// Teste do webhook
router.get('/test', (req, res) => {
    res.json({ status: 'webhook online', timestamp: new Date().toISOString() });
});

module.exports = router;
