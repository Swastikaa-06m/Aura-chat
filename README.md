# Aura — AI Mental Health Companion 🌿

> A safe, anonymous, and supportive AI chat companion available 24/7.

🔗 **Live App:** [https://aura-chat-orcin.vercel.app](https://aura-chat-orcin.vercel.app)

---

## What is Aura?

Aura is a web-based AI chatbot designed to be a compassionate listening ear for anyone who needs to talk. It provides a non-judgmental, safe space to express feelings, explore wellness techniques, and in critical moments, be guided toward professional help.

Aura is **not** a replacement for professional therapy — it is a supportive companion that listens, validates, and gently guides.

---

## Features

- 🤖 **Empathetic AI Conversation** — Powered by Google Gemini, Aura responds with warmth and understanding
- ⚙️ **Custom Instructions** — Personalize how Aura responds to you (tone, style, language)
- 💾 **Persistent Settings** — Your preferences are saved across sessions
- 🚨 **Crisis Detection System** — Automatically detects crisis keywords and provides emergency helpline information instead of AI responses
- 🎨 **Glassmorphism UI** — Clean, modern frosted-glass design with smooth animations
- 🔒 **Privacy Focused** — No account required, fully anonymous

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | n8n (self-hosted, deployed on Railway) |
| AI Model | Google Gemini 2.5 Flash |
| Hosting | Vercel (frontend), Railway (backend) |

---

## How It Works

```
User Message
     ↓
[Vercel Frontend]
     ↓
[n8n Webhook on Railway]
     ↓
[Crisis Check] → Crisis? → Send helpline info immediately
     ↓ No
[Google Gemini AI]
     ↓
[Response back to user]
```

---

## Getting Started (Local Setup)

### Prerequisites
- Node.js installed
- n8n instance running
- Google Gemini API key from [Google AI Studio](https://aistudio.google.com)

### Steps

1. Clone the repository:
```bash
git clone https://github.com/Swastikaa-06m/Aura-chat.git
cd Aura-chat
```

2. Start n8n with CORS enabled:
```bash
# Windows
$env:N8N_CORS_ALLOWED_ORIGINS="http://127.0.0.1:8080"; npx n8n

# Mac/Linux
N8N_CORS_ALLOWED_ORIGINS=http://127.0.0.1:8080 npx n8n
```

3. Import `Web App AI Mental Health Chatbot.json` into n8n and add your Gemini API key

4. Update `N8N_WEBHOOK_URL` in `script.js` with your webhook URL

5. Run the frontend:
```bash
npx live-server
```

---

## Important Disclaimer

⚠️ Aura is an AI and **not a substitute** for professional medical advice, diagnosis, or treatment. If you or someone you know is in crisis, please contact a qualified healthcare provider or local emergency service immediately.

---

## License

This project is for educational and personal use only.
