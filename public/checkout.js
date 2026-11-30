const money=n=>'Rs. '+Number(n||0).toLocaleString('en-PK');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let items=[];
try{items=JSON.parse(sessionStorage.getItem('leery_checkout_cart')||'[]')}catch(e){items=[]}
const list=document.getElementById('checkoutItems'),button=document.getElementById('placeOrder'),message=document.getElementById('checkoutMessage');
function persist(){sessionStorage.setItem('leery_checkout_cart',JSON.stringify(items));render()}
function render(){
 const count=items.reduce((s,x)=>s+Math.max(1,Number(x.qty)||1),0);
 const total=items.reduce((s,x)=>s+Number(x.price)*Math.max(1,Number(x.qty)||1),0);
 document.getElementById('itemCount').textContent=count+' item'+(count===1?'':'s')+' in your order';
 document.getElementById('checkoutSubtotal').textContent=money(total);
 document.getElementById('checkoutTotal').textContent=money(total);
 if(!items.length){list.innerHTML='<div class="checkout-empty"><span>🛒</span><b>Your cart is empty</b><small>Add products to continue to checkout.</small><a href="/products">Browse products</a></div>';button.disabled=true;message.textContent='';return}
 button.disabled=false;
 list.innerHTML=items.map((x,i)=>'<div class="checkout-line"><div class="checkout-thumb">'+(x.image?'<img src="'+esc(x.image)+'" alt="" onerror="this.style.display=\'none\'">':'<span>'+(esc(x.emoji||'📦'))+'</span>')+'</div><div class="checkout-line-info"><b>'+esc(x.name)+'</b><small>'+money(x.price)+' each</small><div class="checkout-qty"><button type="button" data-minus="'+i+'" aria-label="Decrease quantity">−</button><span>'+Math.max(1,Number(x.qty)||1)+'</span><button type="button" data-plus="'+i+'" aria-label="Increase quantity">+</button><button type="button" class="remove-line" data-remove="'+i+'">Remove</button></div></div><strong>'+money(Number(x.price)*Math.max(1,Number(x.qty)||1))+'</strong></div>').join('');
 list.querySelectorAll('[data-minus]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.minus);items[i].qty=Math.max(1,Number(items[i].qty||1)-1);persist()});
 list.querySelectorAll('[data-plus]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.plus);items[i].qty=Math.min(99,Number(items[i].qty||1)+1);persist()});
 list.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{items.splice(Number(b.dataset.remove),1);persist()});
}
render();
button.addEventListener('click',async()=>{
 if(!items.length)return;
 const recipient=document.getElementById('recipient').value.trim();
 if(recipient.length>60){message.textContent='Please use a shorter recipient name.';return}
 button.disabled=true;button.textContent='Checking account…';message.textContent='';
 try{
  const me=await fetch('/api/auth/me');
  if(!me.ok){message.textContent='Sign in or create a buyer account before placing your demo order.';document.querySelector('[data-account-open]')?.click();button.disabled=false;button.textContent='Confirm demo order';return}
  button.textContent='Recording demo order…';
  const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items})});
  const o=await r.json();if(!r.ok)throw new Error(o.error||'Order could not be created');
  sessionStorage.removeItem('leery_checkout_cart');localStorage.removeItem('leery_cart');items=[];
  list.innerHTML='<div class="checkout-success"><span>✓</span><b>Demo order recorded</b><small>Reference: '+esc(o.id)+'</small></div>';
  document.getElementById('itemCount').textContent='Order confirmation';
  document.getElementById('checkoutSubtotal').textContent=money(o.total);document.getElementById('checkoutTotal').textContent=money(o.total);
  message.textContent='Your demo order is saved to your Leery account. No payment was taken and no delivery was scheduled.';
  button.textContent='Demo order confirmed';
 }catch(e){message.textContent=e.message;button.disabled=false;button.textContent='Try again'}
});