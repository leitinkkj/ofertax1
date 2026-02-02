const evolutionService = require('./evolution');
const conversationService = require('./conversation');
const MESSAGES = require('../messages/templates');

// URL do áudio de vendas (altere para seu áudio hospedado)
const AUDIO_URL = 'https://seu-servidor.com/audios/audio-vendas.ogg';

const flowService = {
    // Processar mensagem recebida
    async processMessage(phoneNumber, messageText) {
        let conversation = conversationService.get(phoneNumber);

        // Nova conversa
        if (!conversation) {
            conversation = conversationService.create(phoneNumber);
            await evolutionService.sendText(phoneNumber, MESSAGES.WELCOME);
            return;
        }

        const text = messageText.toLowerCase().trim();

        // Processar baseado no passo atual
        switch (conversation.step) {
            case 0:
                // Recebeu signo solar
                conversationService.update(phoneNumber, { signo: messageText });
                conversationService.nextStep(phoneNumber);
                await evolutionService.sendText(phoneNumber, MESSAGES.ASK_DATE);
                break;

            case 1:
                // Recebeu data de nascimento
                conversationService.update(phoneNumber, { dataNascimento: messageText });
                conversationService.nextStep(phoneNumber);
                await evolutionService.sendText(phoneNumber, MESSAGES.ASK_YEAR);
                break;

            case 2:
                // Recebeu ano de nascimento
                conversationService.update(phoneNumber, { anoNascimento: messageText });
                conversationService.nextStep(phoneNumber);
                await evolutionService.sendText(phoneNumber, MESSAGES.ASK_TIME);
                break;

            case 3:
                // Recebeu hora de nascimento
                conversationService.update(phoneNumber, { horaNascimento: messageText });
                conversationService.nextStep(phoneNumber);
                await evolutionService.sendText(phoneNumber, MESSAGES.ASK_NAME);
                break;

            case 4:
                // Recebeu nome
                const name = messageText.split(' ')[0]; // Pegar primeiro nome
                conversationService.update(phoneNumber, { nome: name });
                conversationService.nextStep(phoneNumber);

                // Enviar mensagem pré-áudio
                await evolutionService.sendText(phoneNumber, MESSAGES.PRE_AUDIO(name));

                // Aguardar 2 segundos e enviar áudio
                await this.delay(2000);
                await evolutionService.sendAudio(phoneNumber, AUDIO_URL);

                // Aguardar 60 segundos (duração do áudio) e enviar oferta
                await this.delay(60000);
                conversationService.nextStep(phoneNumber);
                await evolutionService.sendText(phoneNumber, MESSAGES.OFFER(name));
                break;

            case 5:
                // Aguardando resposta da oferta (SIM/NÃO)
                const conv = conversationService.get(phoneNumber);

                if (text.includes('sim')) {
                    conversationService.nextStep(phoneNumber);
                    await evolutionService.sendText(phoneNumber, MESSAGES.CONFIRM_YES);
                    await this.delay(1500);
                    await evolutionService.sendText(phoneNumber, MESSAGES.HALF_MATERIAL(conv.nome));
                } else if (text.includes('não') || text.includes('nao')) {
                    conversationService.nextStep(phoneNumber);
                    await evolutionService.sendText(phoneNumber, MESSAGES.CONFIRM_NO(conv.nome));
                    await this.delay(1500);
                    await evolutionService.sendText(phoneNumber, MESSAGES.HALF_MATERIAL(conv.nome));
                } else {
                    // Resposta não reconhecida, perguntar novamente
                    await evolutionService.sendText(phoneNumber,
                        `Por favor, responda *SIM* se deseja receber o material ou *NÃO* se preferir não.`);
                }
                break;

            case 6:
                // Aguardando confirmação para enviar metade do material
                if (text.includes('sim')) {
                    conversationService.nextStep(phoneNumber);
                    await evolutionService.sendText(phoneNumber, MESSAGES.SEND_PREVIEW);
                    await this.delay(3000);
                    await evolutionService.sendText(phoneNumber, MESSAGES.PAYMENT_INSTRUCTIONS);
                } else {
                    await evolutionService.sendText(phoneNumber,
                        `Sem problemas! Quando quiser receber, é só me chamar. 😊`);
                }
                break;

            case 7:
                // Conversa finalizada - respostas genéricas
                const finalConv = conversationService.get(phoneNumber);
                if (text.includes('paguei') || text.includes('pago') || text.includes('transferi')) {
                    await evolutionService.sendText(phoneNumber,
                        `Perfeito, ${finalConv.nome}! Vou verificar seu pagamento e liberar o acesso completo em breve! 🚀`);
                } else {
                    await evolutionService.sendText(phoneNumber, MESSAGES.THANK_YOU);
                }
                break;

            default:
                // Reset para nova conversa
                conversationService.create(phoneNumber);
                await evolutionService.sendText(phoneNumber, MESSAGES.WELCOME);
        }
    },

    // Helper para delay
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
};

module.exports = flowService;
