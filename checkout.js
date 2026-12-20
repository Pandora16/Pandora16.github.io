document.addEventListener('DOMContentLoaded', () => {
    const c = getCart();
    const box = document.getElementById('orderSummary');

    let total = 0;
    let has = false;

    // Формирование списка товаров в заказе
    Object.values(c).forEach(item => {
        const p = PRODUCTS[item.id];
        if (!p) return;
        has = true;
        total += p.price * item.qty;
        const line = document.createElement('p');
        line.innerHTML = `
            ${p.name}
            <small>(${item.size})</small>
            <span style="float:right">
                ${item.qty} × ${money(p.price)}
            </span>
        `;
        box.appendChild(line);
    });
    if (!has) {
        box.innerHTML = `
            <p class="muted">
                Корзина пуста.
                <a href="catalog.html" style="color:var(--gold)">
                    Вернуться в каталог
                </a>
            </p>
        `;
    } else {
        box.innerHTML += `
            <hr style="border-color:var(--line)">
            <h3>Итого: ${money(total)}</h3>
        `;
    }

    // Оформление заказа
    document.getElementById('orderForm').addEventListener('submit', e => {
        e.preventDefault();

        if (!has) {
            alert('Сначала добавьте товар в корзину.');
            return;
        }
        const data = Object.fromEntries(new FormData(e.target));

        // Фиксируем отправку формы
        trackGoal('purchase_form_submit', {
            delivery: data.delivery
        });

        // Сохраняем заказ
        localStorage.setItem('nocturne_last_order', JSON.stringify({
            items: c,
            total,
            delivery: data.delivery
        }));

        // Показываем подтверждение заказа
        e.target.hidden = true;
        document.getElementById('success').hidden = false;
        // Фиксируем успешное оформление заказа в Яндекс Метрике
        trackGoal('purchase_success');
        // Очищаем корзину
        saveCart({});
    });

    // Отправка отзыва
    document.getElementById('feedbackForm').addEventListener('submit', e => {
        e.preventDefault();

        trackGoal('feedback_submit', {
            rating: document.getElementById('rating').value
        });
        localStorage.setItem('nocturne_feedback', JSON.stringify({
            rating: document.getElementById('rating').value,
            comment: document.getElementById('feedback').value
        }));
        document.getElementById('feedbackThanks').hidden = false;
        e.target.querySelector('button').disabled = true;
    });
    // Переход к форме отзыва
    document.getElementById('feedbackOpen').addEventListener('click', () => {
        document.getElementById('feedbackForm').scrollIntoView({
            behavior: 'smooth'
        });
    });
});
