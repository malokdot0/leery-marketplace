const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'Rs. '+Number(n||0).toLocaleString('en-PK');
async function loadProductDash(){
 const rows=document.getElementById('productRows'),orders=document.getElementById('orderRows');
 try{
  const meRes=await fetch('/api/auth/me');const me=await meRes.json();
  if(!meRes.ok||!me.user||me.user.role!=='seller'){if(rows)rows.textContent='Sign in with a seller account to view your listings.';return}
  const [pr,or]=await Promise.all([fetch('/api/seller/products'),fetch('/api/orders')]);
  const [products,ordersData]=await Promise.all([pr.json(),or.json()]);
  if(!pr.ok)throw new Error(products.error||'Could not load your products');
  if(!or.ok)throw new Error(ordersData.error||'Could not load your orders');
  document.getElementById('listingCount').textContent=products.length;
  document.getElementById('orderCount').textContent=ordersData.length;
  if(rows)rows.innerHTML=products.length?'<div class="seller-listings">'+products.map(p=>'<article class="seller-listing"><span class="seller-listing-icon">'+esc(p.emoji||'📦')+'</span><div><b>'+esc(p.name)+'</b><small>'+esc(p.category||'Uncategorised')+' · Stock: '+Number(p.stock||0)+'</small></div><strong>'+money(p.price)+'</strong><a href="/product/'+Number(p.id)+'">View ↗</a></article>').join('')+'</div>':'<p class="muted">No products published yet. Add your first product using the form above.</p>';
  if(orders)orders.innerHTML=ordersData.length?ordersData.map(x=>'<div class="orderline"><b>'+esc(x.id)+'</b> · '+(Array.isArray(x.items)?x.items.length:0)+' item type(s) · '+money(x.total)+' · '+esc(x.status)+'</div>').join(''):'No demo orders yet.';
 }catch(e){if(rows)rows.textContent=e.message;if(orders)orders.textContent=e.message}
}
document.getElementById('productForm').addEventListener('submit',async e=>{
 e.preventDefault();const form=e.target,btn=form.querySelector('button[type="submit"],button:not([type])'),msg=document.getElementById('formMsg');
 const d=Object.fromEntries(new FormData(form));d.price=Number(d.price);d.stock=Number(d.stock);if(btn)btn.disabled=true;msg.textContent='Saving your product…';
 try{const r=await fetch('/api/seller/products',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});const x=await r.json();if(!r.ok)throw new Error(x.message||x.error||'Unable to save product');msg.textContent=x.message||'Product saved.';form.reset();await loadProductDash()}catch(err){msg.textContent=err.message}finally{if(btn)btn.disabled=false}
});
window.addEventListener('leery:account-updated',loadProductDash);
loadProductDash();