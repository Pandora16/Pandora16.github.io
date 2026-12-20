# NOCTURNE — учебный интернет-магазин

## Запуск
Откройте `index.html` или опубликуйте папку на GitHub Pages. Внешние фотографии не используются: иллюстрации украшений сделаны CSS-формами и градиентами.

## Структура
- `index.html` — главная
- `catalog.html` — каталог, фильтры и выдвижная корзина
- `checkout.html` — форма заказа и форма обратной связи
- `style.css`, `app.js`, `catalog.js`, `checkout.js` — стили и логика

## Яндекс Метрика
В каждом HTML перед закрывающим `</head>` вставьте стандартный код счётчика Метрики. В `app.js` замените `YOUR_COUNTER_ID` на ID счётчика, а в настройках ниже включите отправку целей. В текущем прототипе вызов `ym` защищён проверкой `window.YANDEX_METRIKA_ID`, поэтому без установки счётчика сайт продолжит работать.

Вставьте в `app.js` после объявления `PRODUCTS`:
`window.YANDEX_METRIKA_ID = YOUR_COUNTER_ID;`

Цели, отправляемые через `reachGoal`:
- `hero_catalog_click`
- `add_to_cart`
- `cart_open`
- `catalog_filter`
- `begin_checkout`
- `purchase_form_submit`
- `feedback_submit`

Это демонстрационные цели, без реальной оплаты и серверной отправки заказов.
