const tg = window.Telegram.WebApp;
tg.expand();

// 👇 БЕРЕМ ССЫЛКУ ИЗ HTML (которую туда положил Python)
const API_BASE = window.SERVER_URL;

// Проверка на всякий случай
if (!API_BASE || API_BASE.includes("{{")) {
    console.error("Critical Error: SERVER_URL not set!");
}

async function sendMessage() {
    const input = document.getElementById('user-input');
    const text = input.value.trim();
    if (!text) return;

    // Сообщение пользователя выводим как есть (текст)
    appendMessage(text, 'user');
    input.value = '';

    try {
        const response = await fetch(`${API_BASE}/chat`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'ngrok-skip-browser-warning': 'true'
            },
            body: JSON.stringify({ 
                message: text 
            })
        });

        if (!response.ok) throw new Error('Network error');
        
        const data = await response.json();
        
        // Ответ бота выводим с форматированием (HTML)
        appendMessage(data.response, 'bot');
        
    } catch (error) {
        appendMessage("Ошибка соединения...", 'bot');
        console.error(error);
    }
}

function appendMessage(text, sender) {
    const container = document.getElementById('chat-container');
    const div = document.createElement('div');
    div.className = `message ${sender}`;

    if (sender === 'bot') {
        try {
            div.innerHTML = marked.parse(text);
        } catch (e) {
            // Если вдруг библиотека не подключена, выводим как текст
            console.error("Библиотека marked не найдена!", e);
            div.innerText = text;
        }
    } else {
        // Сообщения юзера всегда выводим как текст (для безопасности)
        div.innerText = text;
    }

    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}