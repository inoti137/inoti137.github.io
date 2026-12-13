const cart=[];const fmt=n=>new Intl.NumberFormat('fa-IR').format(n);
const count=document.getElementById('cartCount'),items=document.getElementById('cartItems'),total=document.getElementById('cartTotal');
function renderCart(){count.textContent=fmt(cart.length);if(!cart.length){items.textContent='سبد خرید شما خالی است.';total.textContent='۰ تومان';return;}items.innerHTML=cart.map((p,i)=>`<div class="cart-row"><span>${p.name}</span><span>${fmt(p.price)} تومان <button onclick="removeItem(${i})">×</button></span></div>`).join('');total.textContent=fmt(cart.reduce((s,p)=>s+p.price,0))+' تومان';}
function removeItem(i){cart.splice(i,1);renderCart();}
document.querySelectorAll('.add').forEach(b=>b.addEventListener('click',()=>{cart.push({name:b.dataset.product,price:Number(b.dataset.price)});renderCart();}));
const drawer=document.getElementById('cartDrawer'),overlay=document.getElementById('overlay');
function openCart(){drawer.classList.add('open');overlay.classList.add('show')}function closeCart(){drawer.classList.remove('open');overlay.classList.remove('show')}
document.getElementById('cartToggle').onclick=openCart;document.getElementById('closeCart').onclick=closeCart;overlay.onclick=closeCart;
document.querySelectorAll('.filter').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('.product').forEach(p=>p.style.display=btn.dataset.filter==='all'||p.dataset.category===btn.dataset.filter?'':'none');});
document.querySelectorAll('.heart').forEach(b=>b.onclick=()=>b.textContent=b.textContent==='♡'?'♥':'♡');
const panel=document.getElementById('searchPanel');document.getElementById('searchToggle').onclick=()=>panel.classList.toggle('show');document.getElementById('closeSearch').onclick=()=>panel.classList.remove('show');
document.getElementById('searchInput').addEventListener('input',e=>{let q=e.target.value.trim();document.querySelectorAll('.product').forEach(p=>p.style.display=p.dataset.name.includes(q)?'':'none');});
document.getElementById('checkout').onclick=()=>alert('این نسخه نمایشی است. برای دریافت سفارش واقعی باید فرم سفارش و روش پرداخت متصل شود.');
document.getElementById('newsletterForm').onsubmit=e=>{e.preventDefault();alert('در نسخه نمایشی ثبت شد. برای ذخیره واقعی باید سرویس خبرنامه متصل شود.');};
renderCart();