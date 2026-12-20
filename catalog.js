
document.addEventListener('DOMContentLoaded',()=>{
const grid=document.getElementById('products');if(grid)grid.innerHTML=Object.values(PRODUCTS).map(productCard).join('');
const drawer=document.getElementById('drawer'),back=document.getElementById('backdrop');
function render(){const c=getCart(),box=document.getElementById('cartItems');let total=0;box.innerHTML='';Object.entries(c).forEach(([key,item])=>{const p=PRODUCTS[item.id];if(!p)return;total+=p.price*item.qty;const row=document.createElement('div');row.className='drawer-item';row.innerHTML=`<div><b>${p.name}</b><div class="notice">${item.size} · ${item.qty} × ${money(p.price)}</div></div><div><button class="outline" data-remove="${key}" style="padding:5px 9px">−</button> <button class="outline" data-plus="${key}" style="padding:5px 9px">+</button></div>`;box.appendChild(row)});if(!box.children.length)box.innerHTML='<p class="empty">Корзина пока пуста.</p>';document.getElementById('cartTotal').textContent=money(total);document.getElementById('checkoutLink').style.opacity=total?1:.4;document.getElementById('checkoutLink').style.pointerEvents=total?'auto':'none'}
function open(){render();drawer.classList.add('open');back.classList.add('open');trackGoal('cart_open')}function close(){drawer.classList.remove('open');back.classList.remove('open')}
document.getElementById('openCart')?.addEventListener('click',open);document.getElementById('closeCart')?.addEventListener('click',close);back?.addEventListener('click',close);
document.querySelector('.filters')?.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b){document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('#products .product').forEach(p=>p.hidden=b.dataset.filter!=='all'&&p.dataset.category!==b.dataset.filter);trackGoal('catalog_filter',{filter:b.dataset.filter})}});
document.getElementById('cartItems')?.addEventListener('click',e=>{const key=e.target.dataset.remove||e.target.dataset.plus;if(!key)return;const c=getCart();if(e.target.dataset.remove){c[key].qty--;if(c[key].qty<=0)delete c[key]}else c[key].qty++;saveCart(c);render()});
document.getElementById('checkoutLink')?.addEventListener('click',()=>trackGoal('begin_checkout'));
if(new URLSearchParams(location.search).get('openCart')==='1')open();
});
