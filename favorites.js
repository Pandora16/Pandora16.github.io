
document.addEventListener('DOMContentLoaded',()=>{
const grid=document.getElementById('favoriteProducts'),ids=getFavorites(),items=ids.map(id=>PRODUCTS[id]).filter(Boolean);
if(!items.length){grid.innerHTML='<div class="empty" style="grid-column:1/-1"><h3>Пока здесь пусто</h3><p>Сохраняйте украшения, которые вам понравились, чтобы вернуться к ним позже.</p><a class="button" href="catalog.html">Перейти в каталог</a></div>'}
else grid.innerHTML=items.map(productCard).join('');
grid.addEventListener('click',e=>{const b=e.target.closest('[data-favorite]');if(b){e.preventDefault();e.stopPropagation();const id=b.dataset.favorite;toggleFavorite(id);b.closest('.product').remove();if(!grid.querySelector('.product'))grid.innerHTML='<div class="empty" style="grid-column:1/-1"><h3>Список избранного пуст</h3><a class="button" href="catalog.html">Вернуться в каталог</a></div>'}});
});
