
function toggleMenu(){document.getElementById('navlinks').classList.toggle('open')}
function getCart(){return JSON.parse(localStorage.getItem('rumahrasa_cart')||'[]')}
function updateCart(){let n=getCart().reduce((s,p)=>s+p.qty,0);document.querySelectorAll('#cart-count').forEach(e=>e.textContent=n)}
function addToCart(name,price){let c=getCart(),p=c.find(x=>x.name===name);if(p)p.qty++;else c.push({name,price,qty:1});localStorage.setItem('rumahrasa_cart',JSON.stringify(c));updateCart();alert(name+' ditambahkan ke keranjang!')}
function formatRupiah(n){return 'Rp'+Number(n).toLocaleString('id-ID')}
document.addEventListener('DOMContentLoaded',updateCart);
