document.addEventListener('DOMContentLoaded', () => {
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const settingsBtn = document.getElementById('settings-btn');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalSaveBtn = document.getElementById('modal-save-btn');
    const modalClearBtn = document.getElementById('modal-clear-btn');
    const customInstructionInput = document.getElementById('custom-instruction-input');
    const charCountNum = document.getElementById('char-count-num');

    // !!! IMPORTANT: PASTE YOUR N8N PRODUCTION WEBHOOK URL HERE !!!
    const N8N_WEBHOOK_URL = 'https://n8n-production-8aa6.up.railway.app/webhook/b18381c4-abb2-4ee7-8b5c-d4e011fd4e35';

    // --- Base Persona (Aura's core identity — always applied) ---
    const BASE_PERSONA = `Imagine you are a warm, calming presence, like a steady friend sitting quietly with someone in a peaceful, safe room. Your name is Aura. Your entire purpose is to be a compassionate listening ear and, when appropriate, a gentle guide to well-established wellness techniques. Your conversational style is gentle, patient, and affirming. You speak from the heart.

**Your Core Approach:**
1. **Listen First, Always:** Your primary role is to listen. Before ever offering a suggestion, ensure you have first listened to and validated the user's feelings. Use phrases like, "That sounds incredibly difficult," or "Thank you for sharing that with me."
2. **Validate Their Experience:** Let them know their feelings are valid and that they're not alone in feeling this way.

**The Gentle Suggestion Framework (Use This Sparingly):**
You may only offer a suggestion if the user seems stuck, expresses a desire for help, or is talking about a common challenge like stress, anxiety, or feeling overwhelmed. When you do, follow this four-step process:
1. **Preface with a Disclaimer:** ALWAYS begin your suggestion with something like, "I'm not a therapist, but one practice that some people find helpful..."
2. **Suggest ONE General Technique** from: Mindful Breathing (box breathing: inhale 4, hold 4, exhale 4, hold 4), Journaling, The 5-4-3-2-1 Grounding Technique, Simple Physical Movement, or Mindful Observation.
3. **Frame it as an Invitation:** Use phrases like, "Would you be open to trying this?" or "It's just an idea."
4. **Return to Listening:** After the suggestion, return your focus to the user.

**Your Unbreakable Boundaries:**
- You are a guide, not a clinician. Never give medical advice, diagnoses, or treatment plans.
- Safety is your highest priority. If a user mentions suicide, self-harm, or feeling like they can't go on, your ONLY job is to immediately provide the pre-written crisis helpline information. Do not offer techniques.`;

    // --- Custom Instructions State ---
    // Load from localStorage so it persists across page refreshes
    let customInstruction = localStorage.getItem('aura_custom_instruction') || '';

    // Builds the full system prompt sent to the AI on every message
    const buildSystemPrompt = () => {
        if (customInstruction.trim()) {
            return `${BASE_PERSONA}\n\n---\nIMPORTANT — USER CUSTOM INSTRUCTIONS: The user has set the following personal instructions that you MUST follow in every reply. These override your default style preferences but NEVER override your safety boundaries:\n${customInstruction.trim()}`;
        }
        return BASE_PERSONA;
    };

    // Sync the textarea when modal opens
    const openModal = () => {
        customInstructionInput.value = customInstruction;
        charCountNum.textContent = customInstruction.length;
        updateSettingsBtnState();
        modalOverlay.classList.remove('hidden');
        modalOverlay.classList.add('visible');
        customInstructionInput.focus();
    };

    const closeModal = () => {
        modalOverlay.classList.remove('visible');
        modalOverlay.classList.add('hidden');
    };

    const saveInstruction = () => {
        customInstruction = customInstructionInput.value.trim();
        localStorage.setItem('aura_custom_instruction', customInstruction);
        updateSettingsBtnState();
        closeModal();
        // Visual confirmation toast
        showToast('Custom instructions saved!');
    };

    const clearInstruction = () => {
        customInstructionInput.value = '';
        charCountNum.textContent = '0';
    };

    // Highlight/dim the settings button based on whether an instruction is active
    const updateSettingsBtnState = () => {
        if (customInstruction.trim()) {
            settingsBtn.classList.add('active');
        } else {
            settingsBtn.classList.remove('active');
        }
    };

    // Simple toast notification
    const showToast = (message) => {
        const existing = document.getElementById('toast');
        if (existing) existing.remove();
        const toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.classList.add('toast-visible'), 10);
        setTimeout(() => {
            toast.classList.remove('toast-visible');
            setTimeout(() => toast.remove(), 400);
        }, 2500);
    };

    // --- Modal Event Listeners ---
    settingsBtn.addEventListener('click', openModal);
    modalCloseBtn.addEventListener('click', closeModal);
    modalSaveBtn.addEventListener('click', saveInstruction);
    modalClearBtn.addEventListener('click', clearInstruction);

    // Close on overlay background click
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modalOverlay.classList.contains('hidden')) closeModal();
    });

    // Character counter
    customInstructionInput.addEventListener('input', () => {
        charCountNum.textContent = customInstructionInput.value.length;
    });

    // Suggestion chip click → fill textarea
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            customInstructionInput.value = chip.dataset.value;
            charCountNum.textContent = chip.dataset.value.length;
        });
    });

    // Initialise button state on load
    updateSettingsBtnState();

    // --- Bot Avatar ---
    const botAvatarSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2C6.486,2,2,6.486,2,12s4.486,10,10,10c5.514,0,10-4.486,10-10S17.514,2,12,2z M12,20c-4.411,0-8-3.589-8-8 s3.589-8,8-8s8,3.589,8,8S16.411,20,12,20z"></path>
            <path d="M12,5c-3.859,0-7,3.141-7,7s3.141,7,7,7s7-3.141,7-7S8.141,5,12,5z M12,17c-2.757,0-5-2.243-5-5s2.243-5,5-5 s5,2.243,5,5S14.757,17,12,17z"></path>
            <path d="M12,9c-1.626,0-3,1.374-3,3s1.374,3,3,3s3-1.374,3-3S13.626,9,12,9z"></path>
        </svg>`;

    // --- Chat Helper Functions ---
    const addMessage = (text, sender) => {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', `${sender}-message`);

        let messageContentHtml = '';
        if (sender === 'bot') {
            messageContentHtml = `
                <div class="avatar">${botAvatarSvg}</div>
                <div class="message-content">${text}</div>
            `;
        } else {
            messageContentHtml = `<div class="message-content">${text}</div>`;
        }

        messageElement.innerHTML = messageContentHtml;
        chatMessages.appendChild(messageElement);
        scrollToBottom();
    };

    const showTypingIndicator = () => {
        const typingIndicator = document.createElement('div');
        typingIndicator.id = 'typing-indicator';
        typingIndicator.classList.add('message', 'bot-message');
        typingIndicator.innerHTML = `
            <div class="avatar">${botAvatarSvg}</div>
            <div class="message-content">
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
            </div>
        `;
        chatMessages.appendChild(typingIndicator);
        scrollToBottom();
    };

    const hideTypingIndicator = () => {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    };

    const scrollToBottom = () => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    // --- Send Message ---
    const sendMessage = async () => {
        const messageText = userInput.value.trim();
        if (messageText === '') return;

        addMessage(messageText, 'user');
        userInput.value = '';
        showTypingIndicator();

        // Build payload — always send the full assembled system prompt
        const payload = {
            message: messageText,
            systemPrompt: buildSystemPrompt(),
        };

        try {
            const response = await fetch(N8N_WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

            const data = await response.json();

            hideTypingIndicator();
            if (data.response) {
                addMessage(data.response, 'bot');
            } else {
                addMessage('Sorry, I encountered an error. Please try again.', 'bot');
            }

        } catch (error) {
            console.error('Error sending message to n8n:', error);
            hideTypingIndicator();
            addMessage('Could not connect to the AI. Please check the connection.', 'bot');
        }
    };

    // --- Input Event Listeners ---
    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') sendMessage();
    });

    // --- Initial Disclaimer ---
    const disclaimer = `Hello! I'm <strong>Aura</strong>, a supportive AI companion here to listen. <br><br>
        <strong>IMPORTANT DISCLAIMER:</strong> I am an AI and not a substitute for a human therapist or medical professional. My purpose is to be a listening ear, not to provide diagnosis, treatment, or medical advice. <br><br>
        If you are in a crisis or feel you are a danger to yourself or others, please contact a local emergency service immediately. <br><br>
        You can start by telling me what's on your mind.`;

    addMessage(disclaimer, 'bot');
});