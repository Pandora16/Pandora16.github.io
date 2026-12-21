
const PRODUCTS = {
    relict: {
        id: 'relict',
        name: 'Кольцо «Реликт»',
        category: 'Кольца',
        price: 6900,
        metal: 'Серебро 925',
        description: 'Фактурное кольцо с выразительным рельефом. Неровная поверхность напоминает древний артефакт, найденный среди руин.',
        weight: '4 г',
        art: 'ring',
        sizes: ['15', '15.5', '16', '16.5', '17', '17.5', '18', '18.5', '19']
    },
    dusk: {
        id: 'dusk',
        name: 'Серьги «Сумрак»',
        category: 'Серьги',
        price: 8400,
        metal: 'Серебро 925',
        description: 'Удлинённые серьги с плавным силуэтом и тёмным романтичным настроением.',
        weight: 'Пара · 7 г',
        art: 'ear',
        sizes: ['Универсальный размер']
    },
    mor: {
        id: 'mor',
        name: 'Колье «Мор»',
        category: 'Колье',
        price: 12500,
        metal: 'Серебро 925',
        description: 'Колье с подвеской-талисманом. Минималистичная форма сочетается с выразительной фактурой металла.',
        weight: 'Длина цепи 45 см',
        art: 'neck',
        sizes: ['45 см', '50 см']
    },
    thorn: {
        id: 'thorn',
        name: 'Кольцо «Шип»',
        category: 'Кольца',
        price: 7600,
        metal: 'Серебро 925',
        description: 'Скульптурное кольцо с острым силуэтом. Акцентное украшение для тех, кто выбирает смелые детали.',
        weight: '5 г',
        art: 'ring',
        sizes: ['15', '15.5', '16', '16.5', '17', '17.5', '18', '18.5', '19']
    },
    ash: {
        id: 'ash',
        name: 'Кафф «Пепел»',
        category: 'Серьги',
        price: 4200,
        metal: 'Серебро 925',
        description: 'Лаконичный кафф с мягким изгибом. Не требует прокола и легко сочетается с другими украшениями.',
        weight: '1 шт. · 3 г',
        art: 'ear',
        sizes: ['Универсальный размер']
    },
    night: {
        id: 'night',
        name: 'Цепь «Ночь»',
        category: 'Колье',
        price: 9800,
        metal: 'Серебро 925',
        description: 'Серебряная цепь с выразительным плетением — самостоятельный акцент или основа для подвески.',
        weight: 'Длина 50 см',
        art: 'neck',
        sizes: ['45 см', '50 см', '55 см']
    }
};

// Форматирование цены
const money = n => Number(n).toLocaleString('ru-RU') + ' ₽';

// Получение корзины
function getCart() {
    try {
        const raw = JSON.parse(localStorage.getItem('nocturne_cart') || '{}');
        const cart = {};

        const entries = Array.isArray(raw)
            ? raw.map((v, i) => [String(i), v])
            : Object.entries(raw || {});

        entries.forEach(([oldKey, item]) => {
            if (!item) return;

            const id = item.id || oldKey.split('_')[0];
            if (!PRODUCTS[id]) return;

            const size = item.size || PRODUCTS[id].sizes[0];
            const key = id + '_' + size;
            const qty = Math.max(1, Number(item.qty ?? item.quantity ?? 1) || 1);

            if (!cart[key]) {
                cart[key] = { id, size, qty: 0 };
            }

            cart[key].qty += qty;
        });

        return cart;
    } catch (e) {
        return {};
    }
}

// Сохранение корзины
function saveCart(cart) {
    localStorage.setItem('nocturne_cart', JSON.stringify(cart));
    updateCartCount();
}

// Избранное
function getFavorites() {
    try {
        return JSON.parse(localStorage.getItem('nocturne_favorites') || '[]');
    } catch (e) {
        return [];
    }
}

function saveFavorites(favorites) {
    localStorage.setItem(
        'nocturne_favorites',
        JSON.stringify([...new Set(favorites)])
    );

    updateFavoriteCount();
}

// Обновление счётчиков
function updateCartCount() {
    const count = Object.values(getCart())
        .reduce((sum, item) => sum + item.qty, 0);

    document.querySelectorAll('#cartCount').forEach(element => {
        element.textContent = count;
    });
}

function updateFavoriteCount() {
    const count = getFavorites().length;

    document.querySelectorAll('#favoriteCount').forEach(element => {
        element.textContent = count;
    });
}

// Цели Яндекс Метрики
function trackGoal(name, params = {}) {
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
        event: 'demo_goal',
        goal: name,
        ...params
    });

    if (typeof window.ym === 'function') {
        window.ym(115231020, 'reachGoal', name, params);
    }
}

// Уведомления
function toast(message) {
    const element = document.getElementById('toast');
    if (!element) return;

    element.textContent = message;
    element.classList.add('show');

    setTimeout(() => {
        element.classList.remove('show');
    }, 1800);
}

// Добавление и удаление из избранного
function toggleFavorite(id) {
    let favorites = getFavorites();

    const added = !favorites.includes(id);

    if (added) {
        favorites.push(id);

        trackGoal('favourite_add', {
            product: id
        });
    } else {
        favorites = favorites.filter(item => item !== id);

        trackGoal('remove_from_favorites', {
            product: id
        });
    }

    saveFavorites(favorites);

    return added;
}

// Кнопка избранного
function favoriteButton(id) {
    const active = getFavorites().includes(id);

    return `
        <button
            class="heart-btn ${active ? 'is-favorite' : ''}"
            data-favorite="${id}"
            aria-label="${active ? 'Убрать из избранного' : 'В избранное'}"
        >
            ${active ? '♥' : '♡'}
        </button>
    `;
}

// Карточка товара
function productCard(p) {
    return `
        <article class="product" data-category="${p.category}">
            ${favoriteButton(p.id)}

            <a href="product.html?id=${p.id}" class="product-link">
                <div class="product-art ${p.art}"></div>

                <div class="product-info">
                    <div>
                        <h3 class="product-title">${p.name}</h3>
                        <small>${p.metal} · ${p.weight}</small>
                    </div>

                    <b class="price">${money(p.price)}</b>
                </div>
            </a>

            <button
                type="button"
                class="button outline card-details"
                data-add-cart="${p.id}"
            >
                Добавить в корзину
            </button>
        </article>
    `;
}

// Добавление товара в корзину
function addToCart(id, size) {
    const product = PRODUCTS[id];

    if (!product) return;

    const chosenSize = size || product.sizes[0] || 'Универсальный размер';

    const cart = getCart();
    const key = id + '_' + chosenSize;

    if (!cart[key]) {
        cart[key] = {
            id,
            size: chosenSize,
            qty: 0
        };
    }

    cart[key].qty++;

    saveCart(cart);

    trackGoal('add_to_cart', {
        product: id,
        size: chosenSize
    });

    toast('Добавлено в корзину');
}

// Обработчики событий
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateFavoriteCount();

    document.addEventListener('click', e => {

        // Избранное
        const favorite = e.target.closest('[data-favorite]');

        if (favorite) {
            e.preventDefault();
            e.stopPropagation();

            const added = toggleFavorite(favorite.dataset.favorite);

            favorite.classList.toggle('is-favorite', added);
            favorite.textContent = added ? '♥' : '♡';

            favorite.setAttribute(
                'aria-label',
                added ? 'Убрать из избранного' : 'В избранное'
            );

            toast(
                added
                    ? 'Добавлено в избранное'
                    : 'Удалено из избранного'
            );

            return;
        }

        // Добавление товара в корзину
        const addButton = e.target.closest('[data-add-cart]');

        if (addButton) {
            e.preventDefault();

            const id = addButton.dataset.addCart;

            addToCart(id);

            // Открываем боковую корзину на текущей странице
            if (typeof window.openCartDrawer === 'function') {
                window.openCartDrawer();
            } else {
                toast('Товар добавлен. Откройте корзину в шапке сайта.');
            }

            return;
        }

        // Остальные цели
        const goalElement = e.target.closest('[data-goal]');

        if (goalElement) {
            trackGoal(goalElement.dataset.goal);
        }
    });
});
