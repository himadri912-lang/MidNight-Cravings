const NAV_ITEMS = [
  ['Home','index.html'],['Menu','menu.html'],['Package','packages.html'],['Offer','offers.html'],['Order','order.html'],['Shop','shop.html'],['Contact Us','contact.html']
];
const currentPage = location.pathname.split('/').pop() || 'index.html';
const header = document.getElementById('site-header');
if (header) {
  header.innerHTML = `<div class="site-header"><div class="container nav-wrap">
    <a class="brand" href="index.html"><span class="brand-mark">☾</span><span>MidNight <em>Cravings</em></span></a>
    <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
    <nav class="nav-links" aria-label="Main navigation">${NAV_ITEMS.map(([label,url])=>`<a href="${url}" class="${currentPage===url?'active':''}">${label}</a>`).join('')}</nav>
    <div class="nav-actions"><a class="cart-link" href="order.html" aria-label="View order">🛒<span class="cart-count">0</span></a><a class="btn btn-red" href="order.html">Order Now <span>→</span></a></div>
  </div></div>`;
}
const footer = document.getElementById('site-footer');
if (footer) {
  footer.innerHTML = `<footer class="footer"><div class="container"><div class="footer-grid">
    <div class="footer-brand"><a class="brand" href="index.html"><span class="brand-mark">☾</span><span>MidNight <em>Cravings</em></span></a><p>Good food, good mood. Freshly prepared comfort food for every late-night craving.</p><div class="socials"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">◎</a><a href="#" aria-label="YouTube">▶</a></div></div>
    <div><h4>Quick Links</h4><div class="footer-links">${NAV_ITEMS.map(([label,url])=>`<a href="${url}">${label}</a>`).join('')}</div></div>
    <div><h4>Opening Hours</h4><div class="footer-links"><span>Every day</span><span>12:00 PM – 2:00 AM</span><span>Late-night delivery</span><span>11:00 PM – 2:00 AM</span></div></div>
    <div><h4>Stay in the loop</h4><p style="font-size:12px">Get fresh deals and special offers in your inbox.</p><form class="newsletter-form"><div style="display:flex;gap:7px"><input type="email" required placeholder="Your email" aria-label="Email for newsletter" style="min-width:0;width:100%;background:#171717;border:1px solid #383838;border-radius:8px;padding:11px;color:white"><button class="btn" type="submit" style="padding:10px 14px">→</button></div></form></div>
  </div><div class="footer-bottom"><span>© 2026 MidNight Cravings. All rights reserved.</span><span>Made for food lovers, one craving at a time.</span></div></div></footer>`;
}
const toast = document.createElement('div'); toast.className='toast'; toast.setAttribute('role','status'); document.body.appendChild(toast);
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400)}
function getCart(){try{return JSON.parse(localStorage.getItem('midnightCart')||'[]')}catch{return []}}
function saveCart(cart){localStorage.setItem('midnightCart',JSON.stringify(cart));updateCartCount()}
function addToCart(name,price,qty=1){const cart=getCart();const match=cart.find(item=>item.name===name);if(match)match.qty+=qty;else cart.push({name,price:Number(price),qty:Number(qty)});saveCart(cart);showToast(`${name} added to your cart`)}
function updateCartCount(){const count=getCart().reduce((sum,item)=>sum+item.qty,0);document.querySelectorAll('.cart-count').forEach(el=>el.textContent=count)}
function money(value){return '৳'+Number(value).toLocaleString('en-BD')}
window.addToCart=addToCart;window.getCart=getCart;window.saveCart=saveCart;window.money=money;window.showToast=showToast;
updateCartCount();
document.addEventListener('click',event=>{const toggle=event.target.closest('.menu-toggle');if(toggle){const nav=document.querySelector('.nav-links');nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')}});
document.addEventListener('submit',event=>{if(event.target.matches('.newsletter-form')){event.preventDefault();event.target.reset();showToast('Thanks for subscribing!')}});
