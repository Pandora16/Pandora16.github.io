
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('products');
    const drawer = document.getElementById('drawer');
    const back = document.getElementById('backdrop');
    const cartItems = document.getElementById('cartItems');

    // Находим нужные элементы корзины
    if (!drawer || !back || !cartItems) return;

    // Рендер товаров каталога
    if (grid) {
        grid.innerHTML = Object.values(PRODUCTS)
            .map(productCard)
            .join('');
    }

    // Отображение содержимого корзины
    function render() {
        const cart = getCart();
        let total = 0;

        cartItems.innerHTML = '';

        Object.entries(cart).forEach(([key, item]) => {
            const p = PRODUCTS[item.id];
            if (!p) return;

            total += p.price * item.qty;

            const sizes = p.sizes || [item.size];

            const row = document.createElement('div');
            row.className = 'drawer-item';

            row.innerHTML = `
                <div class="drawer-product-art product-art ${p.art}"></div>

                <div class="drawer-product-info">
                    <b>${p.name}</b>

                    <div class="notice">
                        ${money(p.price)}
                    </div>

                    <label class="drawer-size-label">
                        Размер:
                        <select data-size="${key}">
                            ${sizes.map(size => `
                                <option
                                    value="${size}"
                                    ${String(size) === String(item.size) ? 'selected' : ''}
                                >
                                    ${size}
                                </option>
                            `).join('')}
                        </select>
                    </label>

                    <a
                        class="drawer-details"
                        href="product.html?id=${p.id}"
                    >
                        Подробнее →
                    </a>

                    <div class="drawer-quantity">
                        <button class="outline" data-remove="${key}">−</button>
                        <span>${item.qty}</span>
                        <button class="outline" data-plus="${key}">+</button>
                    </div>
                </div>

                <button
                    class="drawer-delete"
                    data-delete="${key}"
                    aria-label="Удалить товар"
                >
                    ×
                </button>
            `;

            cartItems.appendChild(row);
        });

        if (!cartItems.children.length) {
            cartItems.innerHTML =
                '<p class="empty">Корзина пока пуста.</p>';
        }

        document.getElementById('cartTotal').textContent = money(total);

        const checkout = document.getElementById('checkoutLink');

        checkout.style.opacity = total ? '1' : '.4';
        checkout.style.pointerEvents = total ? 'auto' : 'none';
    }

    // Открытие корзины
    function open() {
        render();
        drawer.classList.add('open');
        back.classList.add('open');
        trackGoal('cart_open');
    }

    // Делаем функцию доступной для app.js
    window.openCartDrawer = open;

    // Закрытие корзины
    function close() {
        drawer.classList.remove('open');
        back.classList.remove('open');
    }

    document.getElementById('closeCart')?.addEventListener('click', close);
    back.addEventListener('click', close);

    // Открытие по кнопке корзины в шапке
    document.getElementById('headerCart')?.addEventListener('click', e => {
        e.preventDefault();
        open();
    });

    // Изменение количества и удаление товаров
    cartItems.addEventListener('click', e => {
        const plus = e.target.closest('[data-plus]');
        const minus = e.target.closest('[data-remove]');
        const del = e.target.closest('[data-delete]');

        const key = plus?.dataset.plus ||
                    minus?.dataset.remove ||
                    del?.dataset.delete;

        if (!key) return;

        const cart = getCart();
        if (!cart[key]) return;

        if (plus) {
            cart[key].qty++;
        }

        if (minus) {
            cart[key].qty--;

            if (cart[key].qty <= 0) {
                delete cart[key];
            }
        }

        if (del) {
            delete cart[key];
        }

        saveCart(cart);
        render();
    });

    // Изменение размера товара
    cartItems.addEventListener('change', e => {
        const select = e.target.closest('[data-size]');
        if (!select) return;

        const oldKey = select.dataset.size;
        const cart = getCart();
        const item = cart[oldKey];

        if (!item) return;

        const newSize = select.value;
        const newKey = item.id + '_' + newSize;

        if (cart[newKey]) {
            cart[newKey].qty += item.qty;
        } else {
            cart[newKey] = {
                id: item.id,
                size: newSize,
                qty: item.qty
            };
        }

        delete cart[oldKey];

        saveCart(cart);
        render();
    });

    // Фильтры каталога
    document.querySelector('.filters')?.addEventListener('click', e => {
        const button = e.target.closest('[data-filter]');
        if (!button) return;

        document.querySelectorAll('[data-filter]').forEach(item => {
            item.classList.remove('active');
        });

        button.classList.add('active');

        document.querySelectorAll('#products .product').forEach(product => {
            product.hidden =
                button.dataset.filter !== 'all' &&
                product.dataset.category !== button.dataset.filter;
        });

        trackGoal('catalog_filter', {
            filter: button.dataset.filter
        });
    });

    // Переход к оформлению
    document.getElementById('checkoutLink')?.addEventListener('click', () => {
        trackGoal('begin_checkout');
    });

    // Открытие корзины по параметру URL
    if (new URLSearchParams(location.search).get('openCart') === '1') {
        open();
    }
});
