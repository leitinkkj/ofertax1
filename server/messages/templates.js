const config = require('../config');

// Templates de mensagens do quiz X1
const MESSAGES = {
    // Passo 0: Boas-vindas
    WELCOME: `Olá! 🌟

Vi que você quer descobrir o segredo do seu signo para destravar sua vida financeira.

Para começarmos sua análise, qual é o seu *signo solar*? (Aquele que você já conhece)`,

    // Passo 1: Data de nascimento
    ASK_DATE: `Perfeito! ✨

Agora, para o cálculo preciso do seu *mapa de prosperidade*, me diga:

📅 Qual o *dia e mês* do seu nascimento?`,

    // Passo 2: Ano de nascimento
    ASK_YEAR: `Entendido. 📝

E em qual *ano* você nasceu? 

Isso determina sua regência geracional.`,

    // Passo 3: Hora de nascimento
    ASK_TIME: `Uma das partes mais importantes: 🔮

Você lembra a *hora* em que nasceu?

_(Se não souber, pode dizer "não", mas a hora exata revela detalhes profundos sobre sua Lua)_`,

    // Passo 4: Nome
    ASK_NAME: `Por último, me diga seu *primeiro nome* para eu finalizar sua análise aqui. 💫`,

    // Passo 5: Após coletar dados - mensagem antes do áudio
    PRE_AUDIO: (name) => `${name}, estou finalizando sua análise... 🔮

Aguarde um momento que vou te enviar um áudio importante sobre seu signo lunar.`,

    // Passo 6: Após o áudio - Oferta
    OFFER: (name) => `${name}, sua análise revelou algo *muito importante* sobre seu Signo Lunar! 🌙

Eu preparei um material *COMPLETO* que vai te mostrar:

✅ Seu verdadeiro Signo Lunar
✅ Como destravar seus bloqueios financeiros
✅ O ritual da folha de louro personalizado
✅ Plataforma completa com explicações detalhadas

💰 O investimento é de apenas *$${config.offerPrice} dólares*.

Você está disposto(a) a receber esse material transformador? Responda *SIM* ou *NÃO*`,

    // Passo 7: Proposta de metade do material
    HALF_MATERIAL: (name) => `${name}, eu confio tanto no poder dessa informação que vou fazer algo especial por você... 🎁

Vou te entregar *METADE* do material *ANTES* do pagamento!

Assim você pode ver que não tem risco nenhum. Você vai receber:

📚 Acesso à plataforma
📖 Parte do conteúdo desbloqueado
🔮 Preview das revelações

Depois que você ver o valor, você decide se quer o material completo.

Posso te enviar agora? Responda *SIM*`,

    // Passo 8: Enviar preview
    SEND_PREVIEW: `Perfeito! 🎉

Aqui está seu acesso antecipado:
${config.platformLink}

Explore o conteúdo e quando estiver pronto para desbloquear *TUDO*, me avise!`,

    // Passo 9: Instruções de pagamento
    PAYMENT_INSTRUCTIONS: `Ótimo! Para receber o material completo, faça o pagamento de *$${config.offerPrice}* aqui:

💳 ${config.paymentLink}

Assim que confirmar, vou liberar *TODO* o conteúdo para você! 🚀`,

    // Resposta para "SIM" na oferta
    CONFIRM_YES: `Maravilha! 🙌

Você está prestes a transformar sua vida financeira!`,

    // Resposta para "NÃO" na oferta
    CONFIRM_NO: (name) => `Entendo, ${name}. Mas olha só...

Eu tenho tanta certeza que isso vai mudar sua vida que vou te fazer uma proposta especial!`,

    // Mensagem de agradecimento final
    THANK_YOU: `Obrigada por confiar no Método Marcei! 🙏

Qualquer dúvida, estou aqui!`,
};

module.exports = MESSAGES;
