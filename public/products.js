const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'Rs. '+Number(n||0).toLocaleString('en-PK');
let catalogue=[],visibleCount=16,filtered=[];
const $=id=>document.getElementById(id);
async function loadCatalogue(){
 try{
  const r=await fetch('/api/products');if(!r.ok)throw new Error('Catalogue unavailable');
  catalogue=await r.json();const cats=[...new Set(catalogue.map(p=>p.category).filter(Boolean))].sort();
  $('categoryFilter').innerHTML='<option value="">All categories</option>'+cats.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('');
  const q=new URLSearchParams(location.search);const term=q.get('q')||'';const cat=q.get('category')||'';
  $('catalogQuery').value=term;$('filterSearch').value=term;$('categoryFilter').value=cat;
  $('catalogSearch').addEventListener('submit',e=>{e.preventDefault();$('filterSearch').value=$('catalogQuery').value;applyFilters()});
  ['filterSearch','categoryFilter','maxPrice','discountFilter','sortProducts'].forEach(id=>$(id).addEventListener(id==='filterSearch'?'input':'change',applyFilters));
  $('clearFilters').onclick=resetFilters;$('emptyReset').onclick=resetFilters;
  $('loadMore').onclick=()=>{visibleCount+=16;renderGrid()};
  document.querySelectorAll('[data-cat]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-cat]').forEach(x=>x.classList.toggle('selected',x===b));$('categoryFilter').value=b.dataset.cat;applyFilters()}));
  const cart=JSON.parse(localStorage.getItem('leery_cart')||'[]');$('catalogCartCount').textContent=cart.reduce((n,x)=>n+Number(x.qty||0),0);
  applyFilters();
 }catch(e){$('catalogGrid').innerHTML='<p class="catalog-error">We could not load products. Please refresh and try again.</p>';$('catalogSummary').textContent='Catalogue temporarily unavailable';}
}
function applyFilters(){
 const term=$('filterSearch').value.trim().toLowerCase(),cat=$('categoryFilter').value,max=Number($('maxPrice').value),discount=$('discountFilter').checked;
 filtered=catalogue.filter(p=>(!term||(p.name+' '+p.category).toLowerCase().includes(term))&&(!cat||p.category===cat||p.category.toLowerCase().includes(cat.toLowerCase()))&&(!max||Number(p.price)<=max)&&(!discount||Number(p.discount)>0));
 const sort=$('sortProducts').value;
 if(sort==='price-asc')filtered.sort((a,b)=>a.price-b.price);
 if(sort==='price-desc')filtered.sort((a,b)=>b.price-a.price);
 if(sort==='discount')filtered.sort((a,b)=>(b.discount||0)-(a.discount||0));
 if(sort==='name')filtered.sort((a,b)=>a.name.localeCompare(b.name));
 visibleCount=16;
 const params=new URLSearchParams();if(term)params.set('q',term);if(cat)params.set('category',cat);history.replaceState({},'',location.pathname+(params.size?'?'+params.toString():''));
 $('catalogSummary').textContent=filtered.length+' products found';
 document.querySelectorAll('[data-cat]').forEach(b=>b.classList.toggle('selected',b.dataset.cat===(cat||'')));
 renderGrid();
}
function card(p){
 const count=Number(p.reviewCount||0),rating=Number(p.rating||0),old=Number(p.oldPrice||0),price=Number(p.price||0),discount=Number(p.discount||0);
 const filled=Math.max(0,Math.min(5,Math.round(rating)));
 const stars=count?'<span class="stars">'+'★'.repeat(filled)+'<span class="star-empty">'+'★'.repeat(5-filled)+'</span></span><small class="review-count">('+count+')</small>':'<small class="no-reviews">No ratings yet</small>';
 const sale=old>price&&discount>0;
 const badges=(p.freeDelivery===true?'<span class="card-flag free-delivery">Free Delivery</span>':'')+(p.voucherLabel?'<span class="card-flag voucher">'+esc(p.voucherLabel)+'</span>':'')+(p.coinReward?'<span class="card-flag coin">🪙 '+esc(p.coinReward)+'</span>':'');
 return '<article class="product daraz-product-card" role="link" tabindex="0" aria-label="View '+esc(p.name)+'" onclick="location.href=&#39;/product/'+Number(p.id)+'&#39;" onkeydown="if(event.key===\\'Enter\\')location.href=&#39;/product/'+Number(p.id)+'&#39;"><div class="productart"><img src="'+esc(p.image||'')+'" alt="'+esc(p.name)+'" loading="lazy" onerror="this.style.display=\\'none\\';this.parentElement.classList.add(\\'image-fallback\\');this.parentElement.insertAdjacentHTML(\\'beforeend\\',\\'<span class=\\\\\\'fallback-emoji\\\\\\'>'+esc(p.emoji||'📦')+'</span>\\')">'+(sale?'<span class="daraz-discount-badge">-'+discount+'%</span>':'')+'<button class="wish" type="button" aria-label="Add to wishlist" onclick="event.stopPropagation();this.classList.toggle(\\'wished\\');this.textContent=this.classList.contains(\\'wished\\')?\\'♥\\':\\'♡\\'">♡</button><div class="card-image-badges">'+badges+'</div></div><div class="productbody"><h3>'+esc(p.name)+'</h3><div class="daraz-price">'+money(price)+'</div><div class="daraz-old-line">'+(sale?'<span class="old">'+money(old)+'</span><span class="daraz-discount-text">-'+discount+'%</span>':'')+'</div><div class="daraz-card-rating">'+stars+'</div></div></article>';
}
function renderGrid(){
 const list=filtered.slice(0,visibleCount);$('catalogGrid').innerHTML=list.map(card).join('');$('catalogEmpty').hidden=filtered.length!==0;
 $('showingCount').textContent=filtered.length?'Showing '+list.length+' of '+filtered.length+' products':'';
 $('loadMore').hidden=list.length>=filtered.length;$('loadMore').textContent='Load more products';
}
function addToCart(id,ev){
 const p=catalogue.find(x=>Number(x.id)===Number(id));if(!p)return;
 const cart=JSON.parse(localStorage.getItem('leery_cart')||'[]');const row=cart.find(x=>Number(x.id)===Number(id));
 if(row)row.qty=Number(row.qty||0)+1;else cart.push({...p,qty:1});
 localStorage.setItem('leery_cart',JSON.stringify(cart));$('catalogCartCount').textContent=cart.reduce((n,x)=>n+Number(x.qty||0),0);
 const b=ev&&ev.currentTarget;if(b){const old=b.textContent;b.textContent='Added ✓';setTimeout(()=>b.textContent=old,900)}
}
function resetFilters(){$('filterSearch').value='';$('catalogQuery').value='';$('categoryFilter').value='';$('maxPrice').value='';$('discountFilter').checked=false;$('sortProducts').value='recommended';applyFilters()}
loadCatalogue();