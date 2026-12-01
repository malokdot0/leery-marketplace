const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'Rs. '+Number(n||0).toLocaleString('en-PK');
async function loadGigs(){
 const rows=document.getElementById('gigRows'),requests=document.getElementById('requestRows');
 try{
  const meRes=await fetch('/api/auth/me'),me=await meRes.json();
  if(!meRes.ok||!me.user||me.user.role!=='seller'){if(rows)rows.textContent='Sign in with a seller account to view your services.';return}
  const [sr,qr]=await Promise.all([fetch('/api/seller/services'),fetch('/api/service-inquiries')]);
  const [gigs,enquiries]=await Promise.all([sr.json(),qr.json()]);
  if(!sr.ok)throw new Error(gigs.error||'Could not load your services');
  if(!qr.ok)throw new Error(enquiries.error||'Could not load enquiries');
  document.getElementById('gigCount').textContent=gigs.length;
  document.getElementById('requestCount').textContent=enquiries.length;
  if(rows)rows.innerHTML=gigs.length?'<div class="seller-listings">'+gigs.map(g=>'<article class="seller-listing"><span class="seller-listing-icon">'+esc(g.emoji||'✦')+'</span><div><b>'+esc(g.title)+'</b><small>'+esc(g.category||'Service')+' · '+esc(g.provider||'Independent provider')+'</small></div><strong>'+money(g.price)+'</strong><a href="/service/'+Number(g.id)+'">View ↗</a></article>').join('')+'</div>':'<p class="muted">No services published yet. Publish your first gig using the form above.</p>';
  if(requests)requests.innerHTML=enquiries.length?enquiries.map(x=>'<div class="orderline"><b>'+esc(x.id)+'</b> · '+esc(x.serviceTitle)+' · '+esc(x.customerName)+' · '+esc(x.contact)+' · '+esc(x.brief)+' · '+esc(x.status)+'</div>').join(''):'No client enquiries yet.';
 }catch(e){if(rows)rows.textContent=e.message;if(requests)requests.textContent=e.message}
}
document.getElementById('serviceForm').addEventListener('submit',async e=>{
 e.preventDefault();const form=e.target,btn=form.querySelector('button[type="submit"],button:not([type])'),msg=document.getElementById('serviceMsg');
 const d=Object.fromEntries(new FormData(form));d.price=Number(d.price);if(btn)btn.disabled=true;msg.textContent='Publishing your service…';
 try{const r=await fetch('/api/seller/services',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});const x=await r.json();if(!r.ok)throw new Error(x.message||x.error||'Unable to publish service');msg.textContent=x.message||'Service published.';form.reset();await loadGigs()}catch(err){msg.textContent=err.message}finally{if(btn)btn.disabled=false}
});
window.addEventListener('leery:account-updated',loadGigs);
loadGigs();