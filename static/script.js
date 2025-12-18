const tg = window.Telegram.WebApp;
tg.expand();
tg.enableClosingConfirmation();

const API_BASE = window.SERVER_URL;

// Глобальные переменные
let menuData = [];
let cart = {};

// 1. ЗАГРУЗКА: Качаем меню при старте
window.onload = async function() {
    try {
        const res = await fetch(`${API_BASE}/menu`, {
            headers: { 'ngrok-skip-browser-warning': 'true' }
        });
        if (!res.ok) throw new Error('Ошибка загрузки меню');
        
        menuData = await res.json();
        renderCatalog(menuData);
    } catch (e) {
        document.getElementById('loader').innerHTML = "Ошибка загрузки :(<br>" + e.message;
        console.error(e);
    }
};

// 2. ОТРИСОВКА КАТАЛОГА
function renderCatalog(data) {
    const catalogDiv = document.getElementById('catalog');
    const loader = document.getElementById('loader');
    loader.style.display = 'none';

    data.forEach(category => {
        const title = document.createElement('div');
        title.className = 'category-title';
        title.innerText = category.category;
        catalogDiv.appendChild(title);

        const grid = document.createElement('div');
        grid.className = 'grid';

        category.items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            // Путь к картинке
            const imgSrc = `/static/images/${item.image}`;
            
            // Верстка карточки
            card.innerHTML = `
                <div class="img-container" onclick="showProductDetails('${item.id}')">
                    <img src="${imgSrc}" alt="${item.name}" onerror="this.src='https://placehold.co/400x300?text=No+Image'">
                </div>
                <div class="card-info">
                    <div class="card-name">${item.name}</div>
                    <div class="card-desc">${item.description}</div>
                    <div class="card-footer">
                        <div class="price">${item.price}₽</div>
                        <button class="add-btn" onclick="addToCart('${item.id}')">В корзину</button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
        catalogDiv.appendChild(grid);
    });
}

// 3. ФУНКЦИЯ: "Провалиться в товар" (Пока просто алерт, позже сделаем красиво)
function showProductDetails(id) {
    // Находим товар в базе
    let product;
    menuData.forEach(cat => {
        const found = cat.items.find(i => i.id === id);
        if (found) product = found;
    });

    if (product) {
        tg.showPopup({
            title: product.name,
            message: `${product.description}\n\nЦена: ${product.price}₽`,
            buttons: [{type: "ok"}]
        });
    }
}

// 4. КОРЗИНА
function addToCart(id) {
    if (!cart[id]) cart[id] = 0;
    cart[id]++;
    updateCartBadge();
    tg.HapticFeedback.impactOccurred('light'); // Вибрация
}

function updateCartBadge() {
    let total = 0;
    for (let key in cart) total += cart[key];
    document.getElementById('cart-count').innerText = total;
    
    if (total > 0) {
        tg.MainButton.text = `Оформить заказ (${total} шт)`;
        tg.MainButton.show();
    } else {
        tg.MainButton.hide();
    }
}

tg.MainButton.onClick(() => {
    tg.showAlert("Заказ отправлен повару! (Демо режим)");
});

// 5. ЧАТ С НЕЙРОСЕТЬЮ
function toggleChat() {
    document.getElementById('chat-modal').classList.toggle('open');
}

async function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    appendMsg(text, 'user');
    input.value = '';

    try {
        const response = await fetch(`${API_BASE}/chat`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'ngrok-skip-browser-warning': 'true' 
            },
            body: JSON.stringify({ message: text })
        });
        
        if (!response.ok) throw new Error('Ошибка сервера');

        const data = await response.json();
        appendMsg(data.response, 'bot');
        
    } catch (error) {
        appendMsg("Ошибка связи с мозгом... 😔", 'bot');
        console.error(error);
    }
}

function appendMsg(text, sender) {
    const box = document.getElementById('chat-box');
    const div = document.createElement('div');
    div.className = `msg ${sender}`;
    
    // Если есть marked - используем его, если нет - текст
    if (sender === 'bot' && typeof marked !== 'undefined') {
        div.innerHTML = marked.parse(text);
    } else {
        div.innerText = text;
    }
    
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}