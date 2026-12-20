
const PRODUCTS={
 relict:{id:'relict',name:'Кольцо «Реликт»',category:'Кольца',price:6900,metal:'Серебро 925',description:'Фактурное кольцо с выразительным рельефом. Неровная поверхность напоминает древний артефакт, найденный среди руин.',weight:'4 г',art:'ring',sizes:['15','15.5','16','16.5','17','17.5','18','18.5','19']},
 dusk:{id:'dusk',name:'Серьги «Сумрак»',category:'Серьги',price:8400,metal:'Серебро 925',description:'Удлинённые серьги с плавным силуэтом и тёмным романтичным настроением.',weight:'Пара · 7 г',art:'ear',sizes:['Универсальный размер']},
 mor:{id:'mor',name:'Колье «Мор»',category:'Колье',price:12500,metal:'Серебро 925',description:'Колье с подвеской-талисманом. Минималистичная форма сочетается с выразительной фактурой металла.',weight:'Длина цепи 45 см',art:'neck',sizes:['45 см','50 см']},
 thorn:{id:'thorn',name:'Кольцо «Шип»',category:'Кольца',price:7600,metal:'Серебро 925',description:'Скульптурное кольцо с острым силуэтом. Акцентное украшение для тех, кто выбирает смелые детали.',weight:'5 г',art:'ring',sizes:['15','15.5','16','16.5','17','17.5','18','18.5','19']},
 ash:{id:'ash',name:'Кафф «Пепел»',category:'Серьги',price:4200,metal:'Серебро 925',description:'Лаконичный кафф с мягким изгибом. Не требует прокола и легко сочетается с другими украшениями.',weight:'1 шт. · 3 г',art:'ear',sizes:['Универсальный размер']},
 night:{id:'night',name:'Цепь «Ночь»',category:'Колье',price:9800,metal:'Серебро 925',description:'Серебряная цепь с выразительным плетением — самостоятельный акцент или основа для подвески.',weight:'Длина 50 см',art:'neck',sizes:['45 см','50 см','55 см']}
};
const money=n=>Number(n).toLocaleString('ru-RU')+' ₽';
function getCart(){try{return JSON.parse(localStorage.getItem('nocturne_cart')||'{}')}catch(e){return {}}}
function saveCart(c){localStorage.setItem('nocturne_cart',JSON.stringify(c));updateCartCount()}
function getFavorites(){try{return JSON.parse(localStorage.getItem('nocturne_favorites')||'[]')}catch(e){return []}}
function saveFavorites(f){localStorage.setItem('nocturne_favorites',JSON.stringify([...new Set(f)]));updateFavoriteCount()}
function updateCartCount(){const n=Object.values(getCart()).reduce((a,b)=>a+b.qty,0);document.querySelectorAll('#cartCount').forEach(x=>x.textContent=n)}
function updateFavoriteCount(){const n=getFavorites().length;document.querySelectorAll('#favoriteCount').forEach(x=>x.textContent=n)}
function trackGoal(name,params={}){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'demo_goal',goal:name,...params});if(typeof ym==='function'&&window.YANDEX_METRIKA_ID){ym(window.YANDEX_METRIKA_ID,'reachGoal',name,params)}}
function toast(s){const t=document.getElementById('toast');if(!t)return;t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
function toggleFavorite(id){let f=getFavorites();const added=!f.includes(id);f=added?[...f,id]:f.filter(x=>x!==id);saveFavorites(f);trackGoal(added?'add_to_favorites':'remove_from_favorites',{product:id});return added}
function favoriteButton(id){const active=getFavorites().includes(id);return `<button class="heart-btn ${active?'is-favorite':''}" data-favorite="${id}" aria-label="${active?'Убрать из избранного':'В избранное'}">${active?'♥':'♡'}</button>`}
function productCard(p){return `<article class="product" data-category="${p.category}">${favoriteButton(p.id)}<a href="product.html?id=${p.id}" class="product-link"><div class="product-art ${p.art}"></div><div class="product-info"><div><h3 class="product-title">${p.name}</h3><small>${p.metal} · ${p.weight}</small></div><b class="price">${money(p.price)}</b></div></a><a class="button outline" style="width:100%;margin-top:12px" href="product.html?id=${p.id}">Подробнее</a></article>`}
function addToCart(id,size){const c=getCart(),key=id+'_'+(size||'default');if(!c[key])c[key]={id,size:size||'Универсальный размер',qty:0};c[key].qty++;saveCart(c);trackGoal('add_to_cart',{product:id,size:size||'default'});toast('Добавлено в корзину')}
document.addEventListener('DOMContentLoaded',()=>{updateCartCount();updateFavoriteCount();document.addEventListener('click',e=>{const b=e.target.closest('[data-favorite]');if(b){e.preventDefault();e.stopPropagation();const added=toggleFavorite(b.dataset.favorite);b.classList.toggle('is-favorite',added);b.textContent=added?'♥':'♡';b.setAttribute('aria-label',added?'Убрать из избранного':'В избранное');toast(added?'Добавлено в избранное':'Удалено из избранного')}});document.querySelectorAll('[data-goal]').forEach(el=>el.addEventListener('click',()=>trackGoal(el.dataset.goal)))});
