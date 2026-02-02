module.exports = {
    evolutionApiUrl: process.env.EVOLUTION_API_URL || 'http://localhost:8080',
    evolutionApiKey: process.env.EVOLUTION_API_KEY || 'mude-me',
    instanceName: process.env.INSTANCE_NAME || 'bot-metodo-marcei',
    offerPrice: process.env.OFFER_PRICE || '10',
    paymentLink: process.env.PAYMENT_LINK || 'https://seu-link.com',
    platformLink: process.env.PLATFORM_LINK || 'https://sua-plataforma.com',
};
