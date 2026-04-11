# ✨ Aura — An AI Mental Health Companion

> A safe, anonymous, and supportive full-screen web chat application designed to provide an empathetic listening ear, 24/7.

Aura is an AI chatbot that leverages modern web technologies and a low-code n8n back-end to create a responsive and intelligent conversational agent. It offers a non-judgmental space for users to express their feelings, explore wellness techniques, and, in critical moments, be guided toward professional help.

This project emphasizes ethical AI design, with a robust keyword-based safety system as its core feature, and a premium glassmorphism UI inspired by iOS design language.

---

## 📸 Screenshot

*(Add a screenshot of your application here)*

---

## 🚀 Key Features

*   **Empathetic AI Conversation:** Powered by Google's Gemini 2.5 Flash API and a carefully crafted system prompt, Aura provides warm, validating, and human-like responses.
*   **Custom Instructions:** Users can set personal instructions (e.g., "always be funny", "reply concisely") via a dedicated settings panel. These instructions are assembled into the system prompt client-side and override Aura's default style for every message — without touching the n8n workflow.
*   **Persistent Settings:** Custom instructions are saved in `localStorage` and persist across page refreshes.
*   **Critical Safety Intervention:** A deterministic, keyword-based check in n8n identifies users in crisis and bypasses the AI entirely to provide immediate helpline information.
*   **Supportive Guidance:** Aura gently suggests well-established wellness techniques (mindful breathing, grounding exercises, journaling) without giving prescriptive advice.
*   **iOS Glassmorphism UI:** Full-screen, premium frosted-glass design with animated pastel gradients, smooth message animations, and a polished typing indicator.
*   **Privacy-Focused Architecture:** The entire back-end runs on self-hosted n8n, ensuring complete control over user data.

---

## 🔧 Technology Stack

*   **Front-End:**
    *   HTML5 (Semantic)
    *   CSS3 (Glassmorphism, custom animations, responsive layout)
    *   Vanilla JavaScript (ES6+, async/await, Fetch API, localStorage)
*   **Back-End:**
    *   **n8n** — A self-hosted low-code automation platform that handles webhook routing, crisis detection, and AI API calls.
*   **AI Service:**
    *   **Google Gemini 2.5 Flash** — The core LLM used for generating conversational responses.

---

## 📁 File Structure

```
chatbot/
├── index.html                          # Main UI + Custom Instructions modal
├── style.css                           # Glassmorphism styling & animations
├── script.js                           # Chat logic, custom instructions, API calls
├── favicon.svg                         # SVG favicon (Aura logo)
└── Web App AI Mental Health Chatbot.json  # n8n workflow export (import this into n8n)
```

---

## 🏁 Getting Started

### Prerequisites

*   **Node.js** installed on your machine.
*   A running **n8n** instance (via `npx n8n` or Docker).
*   A **Google AI API Key** from [Google AI Studio](https://ai.google.dev/).

---

### 1. Start n8n with CORS enabled

Run this command in your terminal. The CORS variable allows the frontend (served at port 8080) to communicate with n8n (on port 5678):

```powershell
# Windows PowerShell
$env:N8N_CORS_ALLOWED_ORIGINS="http://127.0.0.1:8080"; npx n8n
```

```bash
# macOS / Linux
N8N_CORS_ALLOWED_ORIGINS=http://127.0.0.1:8080 npx n8n
```

> **Note:** If you serve the frontend on a different port (e.g., 5500 with VS Code Live Server), update the CORS origin accordingly.

---

### 2. Set up the n8n Workflow

1.  Open n8n at [http://localhost:5678](http://localhost:5678) and complete the initial account setup.
2.  Go to **Workflows → Import from File** and select `Web App AI Mental Health Chatbot.json` from this folder.
3.  Inside the workflow, double-click the **"Message a model"** (Gemini) node.
4.  In the **Content** field, make sure it reads:
    ```
    ={{ $('Webhook').item.json.body.systemPrompt }}

    Human: {{ $('Webhook').item.json.body.message }}
    ```
    > This is critical — the system prompt (including any custom instructions) is now assembled on the frontend and sent as `systemPrompt` in the request body.
5.  Add your **Google Gemini API credential** in the Gemini node.
6.  Click the **Activate** toggle (top-right) to make the workflow live.
7.  Click on the **Webhook** node and copy the **Production URL**.

---

### 3. Connect the Frontend to n8n

1.  Open `script.js` and update the `N8N_WEBHOOK_URL` constant (line ~15) with your Production Webhook URL:
    ```javascript
    const N8N_WEBHOOK_URL = 'YOUR_N8N_PRODUCTION_URL_HERE';
    ```

---

### 4. Run the Frontend

Open a terminal in this project folder and run:

```bash
npx -y live-server
```

Your browser will open automatically at `http://127.0.0.1:8080`. You can now start chatting with Aura!

---

## 🧠 n8n Workflow Overview

The back-end logic is contained in a single n8n workflow:

```
[Webhook] → [Check for Crisis (IF)]
                  │
           ┌──────┴──────────────────────────┐
         True                              False
    (crisis keywords)              (normal conversation)
           │                                 │
  [Set Crisis Response]            [Message a model]
           │                         (Gemini 2.5 Flash)
  [Respond to Webhook]                       │
                                    [Set AI Response]
                                             │
                                    [Respond to Webhook]
```

| Node | Role |
|------|------|
| **Webhook** | Entry point — receives `POST` from the frontend with `message` and `systemPrompt` |
| **Check for Crisis** | Scans message for crisis keywords (suicide, self-harm, etc.) |
| **Set Crisis Response** | Hardcoded, safe helpline response — bypasses AI entirely |
| **Message a model** | Calls Gemini API using `systemPrompt` (includes persona + custom instructions) + `message` |
| **Set AI Response** | Extracts clean text from Gemini's nested JSON response |
| **Respond to Webhook** | Returns `{ response: "..." }` back to the frontend |

> **How Custom Instructions work:** The frontend assembles the complete system prompt (Aura's base persona + the user's custom instructions) in JavaScript and sends it as `systemPrompt` in every request. n8n passes it directly to Gemini — no workflow changes needed when instructions change.

---

## ⚙️ Using Custom Instructions

1.  Click the **"Custom Instructions"** button in the top-right corner of the chat header.
2.  Type your instruction in the text area (max 500 characters), or click one of the quick suggestion chips.
3.  Click **"Save Instructions"** — a confirmation toast will appear.
4.  Your instruction is now active! A small blue dot on the button indicates custom instructions are set.
5.  Every message you send will include this instruction appended to Aura's base persona.

**Example instructions:**
- `Always be funny and crack light-hearted jokes to lift my mood.`
- `Be concise and to the point. Avoid lengthy explanations.`
- `Always reply in a formal and professional tone.`

---

## ⚠️ Ethical Disclaimer

This project is an educational proof-of-concept and **is not a substitute for professional medical advice, diagnosis, or treatment**. Aura is an AI and cannot handle a real-world mental health crisis. The crisis detection system is keyword-based and is not foolproof.

If you or someone you know is in crisis, please contact a qualified healthcare provider or local emergency service immediately.

---

## 🔮 Future Scope

*   **Conversation Memory:** Integrate a database (e.g., Supabase, SQLite) to give Aura long-term memory across sessions.
*   **Multiple Chat Threads:** Support separate, named chat sessions (like ChatGPT's sidebar), all respecting the global custom instructions.
*   **User Authentication:** Optional login system to securely save conversation history.
*   **Cloud Deployment:** Host the frontend (Vercel/Netlify) and n8n (Railway/Render) for public accessibility.
*   **Multi-Language Support:** Expand crisis detection and persona to support additional languages.