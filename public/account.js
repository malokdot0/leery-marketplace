/* Leery account preview. Browser-local only; replace with database-backed auth before public transactions. */
(function(){
 const key='leery_demo_account_v1';
 const read=()=>{try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}};
 const save=a=>{localStorage.setItem(key,JSON.stringify(a));sync()};
 const modal=()=>document.getElementById('accountModal');
 function sync(){
  const a=read();
  document.querySelectorAll('[data-account-label]').forEach(el=>el.textContent=a?(a.name.split(' ')[0]+' · Account'):'Sign in / Sign up');
  document.querySelectorAll('[data-seller-link]').forEach(el=>el.hidden=!(a&&a.role==='seller'));
  const welcome=document.getElementById('accountWelcome');
  if(welcome)welcome.textContent=a?('Signed in locally as '+a.name+' · '+a.role):'Create a free Leery account to save your profile and access seller tools.';
  const sellerAction=document.getElementById('sellerAccountAction');
  if(sellerAction)sellerAction.textContent=a&&a.role==='seller'?'Open Seller Center':'Create seller account';
 }
 function open(){const m=modal();if(m){m.hidden=false;sync()}}
 function close(){const m=modal();if(m)m.hidden=true}
 function init(){
  const box=document.createElement('div');box.id='accountModal';box.className='account-modal';box.hidden=true;
  box.innerHTML='<div class="account-backdrop" data-close></div><section class="account-dialog" role="dialog" aria-modal="true" aria-labelledby="accountTitle"><button class="account-x" type="button" data-close aria-label="Close">×</button><div class="account-mark">leery<span>.</span></div><p class="eyebrow">YOUR LEERY ACCOUNT</p><h2 id="accountTitle">Welcome to Leery</h2><p id="accountWelcome">Create a free account to get started.</p><form id="accountForm"><label>Your name<input name="name" required maxlength="60" placeholder="Full name"></label><label>Email address<input name="email" type="email" required maxlength="120" placeholder="you@example.com"></label><label>Account type<select name="role"><option value="buyer">Buyer account</option><option value="seller">Seller / service provider</option></select></label><button class="primary" type="submit">Create / continue</button></form><div class="account-actions"><button type="button" id="sellerAccountAction">Create seller account</button><button type="button" id="signout" hidden>Sign out</button></div><small>Preview account only: this profile is saved in this browser. Do not use a real password or sensitive personal details. Secure cross-device accounts are not connected yet.</small></section>';
  document.body.appendChild(box);
  document.querySelectorAll('[data-account-open]').forEach(b=>b.addEventListener('click',open));
  box.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',close));
  document.getElementById('accountForm').addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));save({name:d.name.trim(),email:d.email.trim().toLowerCase(),role:d.role});close();if(d.role==='seller')location.href=(location.pathname==='/seller/services'?'/seller/services':'/seller/products')});
  document.getElementById('sellerAccountAction').addEventListener('click',()=>{const a=read();if(a){save({...a,role:'seller'});location.href='/seller/products'}else{document.querySelector('#accountForm [name=role]').value='seller';open()}});
  document.getElementById('signout').addEventListener('click',()=>{localStorage.removeItem(key);sync();close()});
  const a=read();if(a)document.getElementById('signout').hidden=false;
  sync();
  if(location.pathname.startsWith('/seller') && (!a||a.role!=='seller')){document.getElementById('sellerGate').hidden=false;document.getElementById('sellerWorkspace').hidden=true}
  if(location.pathname.startsWith('/seller') && a&&a.role==='seller'){document.getElementById('sellerGate').hidden=true;document.getElementById('sellerWorkspace').hidden=false}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
 window.leeryAccount={open,read};
})();