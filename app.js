
const PRODUCTS={
 relict:{id:'relict',name:'Кольцо «Реликт»',category:'Кольца',price:6900,metal:'Серебро 925',description:'Фактурное кольцо с выразительным рельефом. Неровная поверхность напоминает древний артефакт, найденный среди руин.',weight:'4 г',art:'ring',sizes:['15','15.5','16','16.5','17','17.5','18','18.5','19']},
 dusk:{id:'dusk',name:'Серьги «Сумрак»',category:'Серьги',price:8400,metal:'Серебро 925',description:'Удлинённые серьги с плавным силуэтом и тёмным романтичным настроением.',weight:'Пара · 7 г',art:'ear',sizes:['Универсальный размер']},
 mor:{id:'mor',name:'Колье «Мор»',category:'Колье',price:12500,metal:'Серебро 925',description:'Колье с подвеской-талисманом. Минималистичная форма сочетается с выразительной фактурой металла.',weight:'Длина цепи 45 см',art:'neck',sizes:['45 см','50 см']},
 thorn:{id:'thorn',name:'Кольцо «Шип»',category:'Кольца',price:7600,metal:'Серебро 925',description:'Скульптурное кольцо с острым силуэтом. Акцентное украшение для тех, кто выбирает смелые детали.',weight:'5 г',art:'ring',sizes:['15','15.5','16','16.5','17','17.5','18','18.5','19']},
 ash:{id:'ash',name:'Кафф «Пепел»',category:'Серьги',price:4200,metal:'Серебро 925',description:'Лаконичный кафф с мягким изгибом. Не требует прокола и легко сочетается с другими украшениями.',weight:'1 шт. · 3 г',art:'ear',sizes:['Универсальный размер']},
 night:{id:'night',name:'Цепь «Ночь»',category:'Колье',price:9800,metal:'Серебро 925',description:'Серебряная цепь с выразительным плетением — самостоятельный акцент или основа для подвески.',weight:'Длина 50 см',art:'neck',sizes:['45 см','50 см','55 см']}
};
const money=n=>Number(n).toLocaleString('ru-RU')+' ₽';
function getCart(){
 try{
  const raw=JSON.parse(localStorage.getItem('nocturne_cart')||'{}');
  const cart={};
  // Поддерживаем и старый формат корзины, и текущий объект с ключами id_size.
  const entries=Array.isArray(raw)?raw.map((v,i)=>[String(i),v]):Object.entries(raw||{});
  entries.forEach(([oldKey,item])=>{
   if(!item)return;
   const id=item.id||oldKey.split('_')[0];
   if(!PRODUCTS[id])return;
   const size=item.size||PRODUCTS[id].sizes[0]||'Универсальный размер';
   const key=id+'_'+size;
   const qty=Math.max(1,Number(item.qty??item.quantity??1)||1);
   if(!cart[key])cart[key]={id,size,qty:0};
   cart[key].qty+=qty;
  });
  return cart;
 }catch(e){return {}}
}
function saveCart(c){localStorage.setItem('nocturne_cart',JSON.stringify(c));updateCartCount()}
function getFavorites(){try{return JSON.parse(localStorage.getItem('nocturne_favorites')||'[]')}catch(e){return []}}
function saveFavorites(f){localStorage.setItem('nocturne_favorites',JSON.stringify([...new Set(f)]));updateFavoriteCount()}
function updateCartCount(){const n=Object.values(getCart()).reduce((a,b)=>a+b.qty,0);document.querySelectorAll('#cartCount').forEach(x=>x.textContent=n)}
function updateFavoriteCount(){const n=getFavorites().length;document.querySelectorAll('#favoriteCount').forEach(x=>x.textContent=n)}

function trackGoal(name, params = {}) {
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
        event: 'demo_goal',
        goal: name,
        ...params
    });

    if (typeof ym === 'function') {
        ym(115231020, 'reachGoal', name, params);
    }
}

function toast(s){const t=document.getElementById('toast');if(!t)return;t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}

function toggleFavorite(id) {
    let favorites = getFavorites();
    const added = !favorites.includes(id);
    if (added) {
        favorites.push(id);
        // Отправляем цель в Яндекс.Метрику
        trackGoal('favourite_add', {
            product: id
        });
    } else {
        favorites = favorites.filter(item => item !== id);
        // Отдельное событие удаления
        trackGoal('remove_from_favorites', {
            product: id
        });
    }
    saveFavorites(favorites);
    return added;
}

function favoriteButton(id){const active=getFavorites().includes(id);return `<button class="heart-btn ${active?'is-favorite':''}" data-favorite="${id}" aria-label="${active?'Убрать из избранного':'В избранное'}">${active?'♥':'♡'}</button>`}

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

function addToCart(id,size){
 const p=PRODUCTS[id];if(!p)return;
 const chosen=size||p.sizes[0]||'Универсальный размер';
 const c=getCart(),key=id+'_'+chosen;
 if(!c[key])c[key]={id,size:chosen,qty:0};
 c[key].qty++;saveCart(c);trackGoal('add_to_cart',{product:id,size:chosen});toast('Добавлено в корзину');
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateFavoriteCount();

    // Обработка избранного и добавления в корзину
    document.addEventListener('click', e => {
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

            toast(added ? 'Добавлено в избранное' : 'Удалено из избранного');
            return;
        }

        const addButton = e.target.closest('[data-add-cart]');

        if (addButton) {
            e.preventDefault();

            const id = addButton.dataset.addCart;
            addToCart(id);

            // Открываем корзину, если на странице есть её панель
            if (typeof openCartDrawer === 'function') {
                openCartDrawer();
            } else {
                window.location.href = 'catalog.html?openCart=1';
            }

            return;
        }

        const goalElement = e.target.closest('[data-goal]');

        if (goalElement) {
            trackGoal(goalElement.dataset.goal);
        }
    });
});
