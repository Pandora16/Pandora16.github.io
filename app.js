const PRODUCTS={relict:{name:'Кольцо «Реликт»',price:6900},dusk:{name:'Серьги «Сумрак»',price:8400},mor:{name:'Колье «Мор»',price:12500},thorn:{name:'Кольцо «Шип»',price:7600},ash:{name:'Кафф «Пепел»',price:4200},night:{name:'Цепь «Ночь»',price:9800}};
function getCart(){try{return JSON.parse(localStorage.getItem('nocturne_cart')||'{}')}catch(e){return {}}}
function saveCart(c){localStorage.setItem('nocturne_cart',JSON.stringify(c));updateCartCount()}
function updateCartCount(){const c=getCart(),n=Object.values(c).reduce((a,b)=>a+b,0);document.querySelectorAll('#cartCount').forEach(x=>x.textContent=n)}
function toast(s){const t=document.getElementById('toast');if(!t)return;t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
function trackGoal(name,params={}){window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'demo_goal',goal:name,...params});if(typeof ym==='function'&&window.YANDEX_METRIKA_ID){ym(window.YANDEX_METRIKA_ID,'reachGoal',name,params)}}
document.addEventListener('DOMContentLoaded',()=>{updateCartCount();document.querySelectorAll('[data-goal]').forEach(el=>el.addEventListener('click',()=>trackGoal(el.dataset.goal)));});