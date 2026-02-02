const axios = require('axios');
const config = require('../config');

const api = axios.create({
    baseURL: config.evolutionApiUrl,
    headers: {
        'Content-Type': 'application/json',
        'apikey': config.evolutionApiKey,
    },
});

const evolutionService = {
    // Criar instância do WhatsApp
    async createInstance() {
        const response = await api.post('/instance/create', {
            instanceName: config.instanceName,
            qrcode: true,
            integration: 'WHATSAPP-BAILEYS',
        });
        return response.data;
    },

    // Obter QR Code para conexão
    async getQRCode() {
        const response = await api.get(`/instance/qrcode/${config.instanceName}`);
        return response.data;
    },

    // Configurar webhook
    async setWebhook(webhookUrl) {
        const response = await api.post(`/webhook/set/${config.instanceName}`, {
            url: webhookUrl,
            webhookByEvents: false,
            webhookBase64: false,
            events: [
                'MESSAGES_UPSERT',
                'CONNECTION_UPDATE',
            ],
        });
        return response.data;
    },

    // Enviar mensagem de texto
    async sendText(number, text) {
        const response = await api.post(`/message/sendText/${config.instanceName}`, {
            number: number,
            text: text,
        });
        return response.data;
    },

    // Enviar áudio
    async sendAudio(number, audioUrl) {
        const response = await api.post(`/message/sendWhatsAppAudio/${config.instanceName}`, {
            number: number,
            audio: audioUrl,
        });
        return response.data;
    },

    // Enviar imagem
    async sendImage(number, imageUrl, caption = '') {
        const response = await api.post(`/message/sendMedia/${config.instanceName}`, {
            number: number,
            mediatype: 'image',
            media: imageUrl,
            caption: caption,
        });
        return response.data;
    },

    // Enviar vídeo
    async sendVideo(number, videoUrl, caption = '') {
        const response = await api.post(`/message/sendMedia/${config.instanceName}`, {
            number: number,
            mediatype: 'video',
            media: videoUrl,
            caption: caption,
        });
        return response.data;
    },
};

module.exports = evolutionService;
