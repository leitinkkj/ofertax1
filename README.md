# Bot WhatsApp X1 - Método Marcei 🌙

Bot de automação para WhatsApp usando **Evolution API** com estratégia de vendas X1 baseada em quiz interativo.

## 🚀 Funcionalidades

- ✅ Integração com Evolution API v2
- ✅ Quiz interativo para coleta de dados astrológicos
- ✅ Envio automático de texto, áudio, imagem e vídeo
- ✅ Fluxo de vendas com micro-compromissos
- ✅ Proposta de "metade do material antes"
- ✅ Gerenciamento de estado de conversas

## 📋 Pré-requisitos

- Docker e Docker Compose instalados
- Node.js 18+ (opcional, para desenvolvimento)

## 🛠️ Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/leitinkkj/ofertax1.git
cd ofertax1
```

### 2. Configure as variáveis de ambiente

Edite o arquivo `.env`:

```env
EVOLUTION_API_KEY=sua-chave-api
INSTANCE_NAME=bot-metodo-marcei
PAYMENT_LINK=https://seu-link-de-pagamento.com
PLATFORM_LINK=https://sua-plataforma.com
```

Edite o arquivo `.env.evolution`:

```env
AUTHENTICATION_API_KEY=sua-chave-api
```

### 3. Inicie com Docker

```bash
docker-compose up -d
```

### 4. Configure a instância

Acesse `http://localhost:3000/setup` para criar a instância.

### 5. Conecte seu WhatsApp

Acesse `http://localhost:3000/qrcode` e escaneie o QR Code.

### 6. Configure o Webhook

Use o endpoint da Evolution API para configurar o webhook apontando para:
`http://seu-servidor:3000/webhook`

## 📱 Fluxo do Quiz

| Etapa | Ação |
|-------|------|
| 1 | Boas-vindas + Pedir signo solar |
| 2 | Pedir dia/mês de nascimento |
| 3 | Pedir ano de nascimento |
| 4 | Pedir hora de nascimento |
| 5 | Pedir primeiro nome |
| 6 | Enviar áudio de vendas |
| 7 | Oferta de $10 |
| 8 | Proposta: metade do material antes |

## 📁 Estrutura do Projeto

```
├── docker-compose.yml
├── .env
├── .env.evolution
└── server/
    ├── index.js
    ├── config.js
    ├── routes/
    │   └── webhook.js
    ├── services/
    │   ├── evolution.js
    │   ├── conversation.js
    │   └── flow.js
    ├── messages/
    │   └── templates.js
    └── storage/
        └── conversations.json
```

## 🔧 Personalização

### Alterar mensagens
Edite `server/messages/templates.js`

### Alterar URL do áudio
Edite a constante `AUDIO_URL` em `server/services/flow.js`

### Alterar preço
Altere `OFFER_PRICE` no arquivo `.env`

## 📞 Endpoints

| Endpoint | Método | Descrição |
|----------|--------|-----------|
| `/health` | GET | Status do servidor |
| `/setup` | GET | Criar instância no WhatsApp |
| `/qrcode` | GET | Obter QR Code para conexão |
| `/webhook` | POST | Receber webhooks da Evolution API |

## 📜 Licença

MIT

---

Desenvolvido com 💜 para estratégias X1
