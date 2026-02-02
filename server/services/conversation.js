const fs = require('fs');
const path = require('path');

const STORAGE_FILE = path.join(__dirname, '../storage/conversations.json');

// Garantir que o arquivo existe
if (!fs.existsSync(path.dirname(STORAGE_FILE))) {
    fs.mkdirSync(path.dirname(STORAGE_FILE), { recursive: true });
}
if (!fs.existsSync(STORAGE_FILE)) {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify({}));
}

const conversationService = {
    // Carregar todas as conversas
    loadAll() {
        try {
            const data = fs.readFileSync(STORAGE_FILE, 'utf8');
            return JSON.parse(data);
        } catch {
            return {};
        }
    },

    // Salvar todas as conversas
    saveAll(conversations) {
        fs.writeFileSync(STORAGE_FILE, JSON.stringify(conversations, null, 2));
    },

    // Obter estado de uma conversa
    get(phoneNumber) {
        const conversations = this.loadAll();
        return conversations[phoneNumber] || null;
    },

    // Criar/Atualizar conversa
    update(phoneNumber, data) {
        const conversations = this.loadAll();
        conversations[phoneNumber] = {
            ...conversations[phoneNumber],
            ...data,
            updatedAt: new Date().toISOString(),
        };
        this.saveAll(conversations);
        return conversations[phoneNumber];
    },

    // Criar nova conversa
    create(phoneNumber) {
        return this.update(phoneNumber, {
            step: 0,
            signo: null,
            dataNascimento: null,
            anoNascimento: null,
            horaNascimento: null,
            nome: null,
            createdAt: new Date().toISOString(),
        });
    },

    // Avançar para próximo passo
    nextStep(phoneNumber) {
        const conversation = this.get(phoneNumber);
        if (conversation) {
            return this.update(phoneNumber, { step: conversation.step + 1 });
        }
        return null;
    },
};

module.exports = conversationService;
