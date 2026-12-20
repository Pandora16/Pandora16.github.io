NOCTURNE — обновлённый учебный магазин

Страницы: index.html, catalog.html, favorites.html, product.html?id=relict, checkout.html.
Все файлы должны лежать в корне одного GitHub-репозитория.

Функции:
- Избранное хранится в localStorage, доступно через сердечко в шапке.
- Карточка товара открывается через product.html?id=ID.
- У колец есть выбор размера; у колье — длины. Выбранный размер сохраняется в корзине.
- Корзина и избранное сохраняются между страницами.
- В app.js оставлен trackGoal для подключения Яндекс Метрики.

События: add_to_favorites, remove_from_favorites, product_view, product_size_select, add_to_cart, catalog_filter, cart_open, begin_checkout, purchase_form_submit, feedback_submit.
Для реального приёма заказов и отзывов нужен сервер; сейчас это демонстрация с локальным хранением.
