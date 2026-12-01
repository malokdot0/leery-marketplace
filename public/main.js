const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cart=JSON.parse(localStorage.getItem('leery_cart')||'[]');let all=[];let activeCategory='All';const money=n=>'Rs. '+Number(n).toLocaleString('en-PK');async function init(){setupHeroSlider();setupCampaignBanners();try{drawCart()}catch(e){console.error('Cart could not initialise',e)}try{const response=await fetch('/api/products');if(!response.ok)throw new Error('Catalogue request failed: '+response.status);const data=await response.json();if(!Array.isArray(data))throw new Error('Catalogue response was not a product list');all=data;render(all);renderDeals();renderMobileFeed()}catch(e){console.error('Product catalogue failed',e);const message='<p class="catalog-error">Products are temporarily unavailable. Please refresh shortly.</p>';['products','dealProducts','dailyProducts','recommendedProducts'].forEach(id=>{const el=document.getElementById(id);if(el)el.innerHTML=message})}}function card(p){
 const count=Number(p.reviewCount||0),rating=Number(p.rating||0),old=Number(p.oldPrice||0),price=Number(p.price||0),discount=Number(p.discount||0);
 const filled=Math.max(0,Math.min(5,Math.round(rating)));
 const stars=count?'<span class="stars">'+'★'.repeat(filled)+'<span class="star-empty">'+'★'.repeat(5-filled)+'</span></span><small class="review-count">('+count+')</small>':'<small class="no-reviews">No ratings yet</small>';
 const sale=old>price&&discount>0;
 const badges=(p.freeDelivery===true?'<span class="card-flag free-delivery">Free Delivery</span>':'')+(p.voucherLabel?'<span class="card-flag voucher">'+esc(p.voucherLabel)+'</span>':'')+(p.coinReward?'<span class="card-flag coin">🪙 '+esc(p.coinReward)+'</span>':'');
 return '<article class="product daraz-product-card" role="link" tabindex="0" aria-label="View '+esc(p.name)+'" onclick="openProduct('+Number(p.id)+')"><div class="productart"><span class="fallback-emoji">'+esc(p.emoji||'📦')+'</span><img src="'+esc(p.image||'')+'" alt="'+esc(p.name)+'" loading="lazy" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'image-fallback\')">'+(sale?'<span class="daraz-discount-badge">-'+discount+'%</span>':'')+'<button class="wish" type="button" aria-label="Add to wishlist" onclick="event.stopPropagation();wish(this)">♡</button><div class="card-image-badges">'+badges+'</div></div><div class="productbody"><h3>'+esc(p.name)+'</h3><div class="daraz-price">'+money(price)+'</div><div class="daraz-old-line">'+(sale?'<span class="old">'+money(old)+'</span><span class="daraz-discount-text">-'+discount+'%</span>':'')+'</div><div class="daraz-card-rating">'+stars+'</div></div></article>';
}

function renderMobileFeed(){const el=document.getElementById('mobileProducts');if(el)el.innerHTML=all.slice(0,12).map(card).join('')||'<p>No products available yet.</p>'}
function render(list){document.getElementById('products').innerHTML=list.map(card).join('')||'<p>No matching products.</p>'}function renderDeals(){let deals=all.slice().sort((a,b)=>b.discount-a.discount).slice(0,8);let el=document.getElementById('dealProducts');if(el)el.innerHTML=deals.map(card).join('');let daily=document.getElementById('dailyProducts');if(daily)daily.innerHTML=all.slice(0,4).map(card).join('');let rec=document.getElementById('recommendedProducts');if(rec)rec.innerHTML=all.slice(8,16).map(card).join('')}function search(){const input=document.getElementById('q');const q=input.value.trim().toLowerCase();const url=new URL(location.href);if(q)url.searchParams.set('q',q);else url.searchParams.delete('q');history.replaceState({},'',url);render(q?all.filter(p=>(p.name+' '+p.category).toLowerCase().includes(q)):all);const heading=document.querySelector('#all-products .sectionhead h2');if(heading)heading.textContent=q?'Search results for “'+input.value.trim()+'”':'Shop all products';document.getElementById('all-products').scrollIntoView({behavior:'smooth'});}function filterCategory(cat){activeCategory=cat;const groups={'Electronics':['electronics','mobiles','computing'],'Home':['home'],'Groceries':['groceries'],'Mother & Baby':['mother & baby'],'Automotive':['automotive'],'Sports':['sports'],'Fashion':['fashion'],'Beauty':['beauty']};const terms=groups[cat]||[cat.toLowerCase()];let list=cat==='All'?all:all.filter(p=>terms.some(t=>p.category.toLowerCase().includes(t)));render(list);document.getElementById('deals').scrollIntoView({behavior:'smooth'});document.querySelectorAll('[data-category]').forEach(a=>a.classList.toggle('selected',a.dataset.category===cat))}function add(id){let p=all.find(x=>x.id===id),row=cart.find(x=>x.id===id);if(row)row.qty++;else cart.push({...p,qty:1});drawCart();document.getElementById('cart').scrollIntoView({behavior:'smooth',block:'nearest'})}function wish(btn){btn.classList.toggle('wished');btn.textContent=btn.classList.contains('wished')?'♥':'♡'}function drawCart(){localStorage.setItem('leery_cart',JSON.stringify(cart));document.getElementById('cartCount').textContent=cart.reduce((s,x)=>s+x.qty,0);document.getElementById('cartItems').innerHTML=cart.length?cart.map(x=>'<div class="cartrow"><span>'+esc(x.emoji)+' '+esc(x.name)+' × '+Number(x.qty)+'</span><div><button onclick="changeQty('+x.id+',-1)">−</button><b>'+money(x.price*x.qty)+'</b><button onclick="changeQty('+x.id+',1)">+</button></div></div>').join(''):'Your cart is empty. Add something you love.';let total=cart.reduce((s,x)=>s+x.price*x.qty,0);let t=document.getElementById('cartTotal');if(t)t.textContent=money(total)}function changeQty(id,n){let x=cart.find(x=>x.id===id);if(!x)return;x.qty+=n;if(x.qty<=0)cart=cart.filter(y=>y.id!==id);drawCart()}function checkout(){if(!cart.length){document.getElementById('orderMsg').textContent='Add products before checkout.';return}sessionStorage.setItem('leery_checkout_cart',JSON.stringify(cart));location.href='/checkout'}init();
window.addEventListener('DOMContentLoaded',()=>{const q=new URLSearchParams(location.search).get('q');if(q){const input=document.getElementById('q');if(input){input.value=q;setTimeout(search,150)}}});
function collectVoucher(){let m=document.getElementById('voucherNotice');if(!m){m=document.createElement('p');m.id='voucherNotice';m.className='muted';document.querySelector('.voucher-strip').appendChild(m)}m.textContent='Demo vouchers collected for this browser session.';sessionStorage.setItem('leery_demo_vouchers','collected')}

function openProduct(id){location.href='/product/'+id}

function setupHeroSlider(){
 const hero=document.querySelector('.hero-slider');if(!hero||hero.dataset.ready)return;hero.dataset.ready='1';
 const copy=hero.querySelector('.hero-copy'),stage=hero.querySelector('.hero-product-stage'),dots=[...hero.querySelectorAll('.slider-dots i')],arrows=[...hero.querySelectorAll('.hero-arrows button')];
 const slides=[
  {kicker:'TECH & EVERYDAY ESSENTIALS',title:'Upgrade your<br><em>everyday tech.</em>',desc:'Discover useful electronics, accessories and smart finds.',cta:'Explore electronics',url:'/products?category=Electronics',tone:'tech',image:'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&q=85',alt:'Modern electronics and technology products'},
  {kicker:'THE EVERYDAY STYLE EDIT',title:'Find your next<br><em>favourite look.</em>',desc:'Explore fashion, bags, footwear and everyday essentials.',cta:'Shop fashion',url:'/products?category=Fashion',tone:'style',image:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=85',alt:'Fashion collection in a modern retail setting'},
  {kicker:'HOME, MADE MORE YOU',title:'Thoughtful finds.<br><em>Better living.</em>',desc:'Refresh your space with practical home and lifestyle picks.',cta:'Explore home',url:'/products?category=Home',tone:'home',image:'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=85',alt:'Warm modern home interior'}
 ];
 let active=0,timer=null,paused=false;
 function show(n){
  active=(n+slides.length)%slides.length;const x=slides[active];
  copy.querySelector('.hero-kicker').textContent=x.kicker;copy.querySelector('h1').innerHTML=x.title;copy.querySelector('p').textContent=x.desc;
  const link=copy.querySelector('.hero-btn');link.innerHTML=x.cta+' <b>›</b>';link.href=x.url;
  hero.dataset.tone=x.tone;
  stage.innerHTML='<img class="hero-banner-image" src="'+esc(x.image)+'" alt="'+esc(x.alt)+'">';
  dots.forEach((d,i)=>{d.classList.toggle('active',i===active);d.setAttribute('aria-label','Show banner '+(i+1));d.setAttribute('role','button');d.tabIndex=0});
 }
 function stop(){if(timer){clearInterval(timer);timer=null}}
 function start(){stop();if(!paused&&!document.hidden&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(()=>show(active+1),6000)}
 arrows.forEach((b,i)=>b.addEventListener('click',()=>{show(active+(i===0?-1:1));start()}));
 dots.forEach((d,i)=>{d.style.cursor='pointer';d.addEventListener('click',()=>{show(i);start()});d.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(i);start()}})});
 hero.addEventListener('mouseenter',()=>{paused=true;stop()});hero.addEventListener('mouseleave',()=>{paused=false;start()});
 hero.addEventListener('focusin',()=>{paused=true;stop()});hero.addEventListener('focusout',()=>{paused=false;start()});
 document.addEventListener('visibilitychange',start);show(0);start();
}
function setupCampaignBanners(){
 const images={
  electronics:'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900&q=85',
  home:'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85',
  fashion:'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=85'
 };
 document.querySelectorAll('[data-campaign]').forEach(el=>{
  const key=el.dataset.campaign;if(!images[key])return;
  el.style.backgroundImage='linear-gradient(90deg,rgba(20,24,32,.82),rgba(20,24,32,.14)),url("'+images[key]+'")';
  const photo=el.querySelector('.campaign-photo');if(photo)photo.remove();
 });
}