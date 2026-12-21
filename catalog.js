
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('products');
    const drawer = document.getElementById('drawer');
    const back = document.getElementById('backdrop');
    const cartItems = document.getElementById('cartItems');

    if (grid) {
        grid.innerHTML = Object.values(PRODUCTS)
            .map(productCard)
            .join('');
    }

    // Отображение корзины
    function render() {
        const cart = getCart();
        let total = 0;

        cartItems.innerHTML = '';

        Object.entries(cart).forEach(([key, item]) => {
            const p = PRODUCTS[item.id];
            if (!p) return;

            total += p.price * item.qty;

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
                            ${p.sizes.map(size => `
                                <option
                                    value="${size}"
                                    ${size === item.size ? 'selected' : ''}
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

    // Открытие и закрытие боковой корзины
    function open() {
        render();
        drawer.classList.add('open');
        back.classList.add('open');
        trackGoal('cart_open');
    }
    function close() {
        drawer.classList.remove('open');
        back.classList.remove('open');
    }
    document.getElementById('closeCart')?.addEventListener('click', close);
    back?.addEventListener('click', close);

    document.getElementById('headerCart')?.addEventListener('click', e => {
        e.preventDefault();
        open();
    });

    // Добавление товара из каталога
    grid?.addEventListener('click', e => {
        const button = e.target.closest('[data-add-cart]');
        if (!button) return;

        const id = button.dataset.addCart;

        addToCart(id);
        open();
    });

    // Изменение количества и удаление
    cartItems?.addEventListener('click', e => {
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
            if (cart[key].qty <= 0) delete cart[key];
        }
        if (del) {
            delete cart[key];
        }

        saveCart(cart);
        render();
    });

    // Изменение размера товара
    cartItems?.addEventListener('change', e => {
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

    document.getElementById('checkoutLink')?.addEventListener('click', () => {
        trackGoal('begin_checkout');
    });

    // Открытие корзины по ссылке с параметром
    if (new URLSearchParams(location.search).get('openCart') === '1') {
        open();
    }
});
