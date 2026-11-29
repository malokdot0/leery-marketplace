const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'Rs. '+Number(n||0).toLocaleString('en-PK');
const id=Number(location.pathname.split('/').filter(Boolean).pop());
let product,quantity=1,allProducts=[];
const stars=(rating)=>{const n=Math.max(0,Math.min(5,Math.round(Number(rating)||0)));return '<span class="stars" aria-label="'+Number(rating||0).toFixed(1)+' out of 5">'+('★'.repeat(n))+('<span class="star-empty">'+('★'.repeat(5-n))+'</span>')+'</span>'};
function productCard(p){const rating=Number(p.rating||0),count=Number(p.reviewCount||0);return '<article class="product related-card"><a class="related-open" href="/product/'+Number(p.id)+'"><div class="productart"><img src="'+esc(p.image||'')+'" alt="'+esc(p.name)+'" loading="lazy" onerror="this.style.display=\'none\';this.parentElement.classList.add(\'image-fallback\');this.parentElement.insertAdjacentHTML(\'beforeend\',\'<span class=\\\'fallback-emoji\\\'>'+esc(p.emoji||'📦')+'</span>\')"></div><div class="productbody"><div class="rating">'+(count?stars(rating)+' <b>'+rating.toFixed(1)+'</b> <small>('+count+' reviews)</small>':'<small>No reviews yet</small>')+'</div><h3>'+esc(p.name)+'</h3><div class="price-line"><span class="price">'+fmt(p.price)+'</span><span class="old">'+(Number(p.oldPrice)>Number(p.price)?fmt(p.oldPrice):'')+'</span></div></div></a></article>'}
async function boot(){
 const root=document.getElementById('productDetail');
 try{
  allProducts=await fetch('/api/products').then(r=>{if(!r.ok)throw Error();return r.json()});
  product=allProducts.find(p=>Number(p.id)===id);
  if(!product){root.innerHTML='<h2>Product not found</h2><a href="/products">Back to products</a>';return}
  document.title=product.name+' | Leery';document.getElementById('crumbName').textContent=product.name;
  const count=Number(product.reviewCount||0),rating=Number(product.rating||0);
  root.innerHTML='<div class="detail-gallery"><div class="detail-main-image"><img src="'+esc(product.image)+'" alt="'+esc(product.name)+'" onerror="this.style.display=\'none\';this.parentElement.insertAdjacentHTML(\'beforeend\',\'<span class=\\\'detail-fallback\\\'>'+esc(product.emoji||'📦')+'</span>\')"></div></div><div class="detail-info"><div class="detail-brand">LEERY MARKETPLACE <span>› '+esc(product.category)+'</span></div><h1>'+esc(product.name)+'</h1><a class="detail-rating" href="#customerReviews">'+(count?stars(rating)+' <b>'+rating.toFixed(1)+'/5</b> <span>'+count+' customer review'+(count===1?'':'s')+'</span>':'<span>No customer reviews yet · Be the first</span>')+'</a><div class="detail-price">'+fmt(product.price)+(Number(product.oldPrice)>Number(product.price)?' <del>'+fmt(product.oldPrice)+'</del> <b>-'+Number(product.discount||0)+'%</b>':'')+'</div><div class="detail-perks"><span>✓ Product listing</span><span>🚚 Delivery setup coming soon</span><span>↩ Returns policy not yet active</span></div><div class="detail-quantity"><b>Quantity</b><button id="minus" type="button">−</button><span id="qty">1</span><button id="plus" type="button">+</button></div><div class="detail-actions"><button id="buyNow" class="buy-now" type="button">Buy Now</button><button id="addCart" class="add-cart" type="button">Add to Cart</button></div><div id="detailNotice" class="notice">Demo checkout only. No payment is collected and no delivery is scheduled.</div><div class="seller-box"><b>Sold by</b><p>Leery Marketplace Demo Seller</p><small>Seller verification is not yet available.</small></div></div><section class="detail-description" id="details"><h2>Product details</h2><p>'+esc(product.name)+' · '+esc(product.category)+'</p><p>Price: '+fmt(product.price)+'</p></section>';
  document.getElementById('minus').onclick=()=>{quantity=Math.max(1,quantity-1);document.getElementById('qty').textContent=quantity};
  document.getElementById('plus').onclick=()=>{quantity=Math.min(99,quantity+1);document.getElementById('qty').textContent=quantity};
  document.getElementById('addCart').onclick=()=>addCart(false);
  document.getElementById('buyNow').onclick=()=>addCart(true);
  const related=allProducts.filter(x=>Number(x.id)!==id).sort((a,b)=>(a.category===product.category?0:1)-(b.category===product.category?0:1)).slice(0,8);
  document.getElementById('moreProducts').innerHTML=related.map(productCard).join('')||'<p>More products will appear here soon.</p>';
  await loadReviews();
 }catch(e){root.innerHTML='<p>Unable to load product right now. Please refresh.</p>'}
}
function addCart(goCheckout){let cart=JSON.parse(localStorage.getItem('leery_cart')||'[]');let line=cart.find(x=>Number(x.id)===id);if(line)line.qty=Math.min(99,Number(line.qty||0)+quantity);else cart.push({...product,qty:quantity});localStorage.setItem('leery_cart',JSON.stringify(cart));document.getElementById('detailNotice').textContent='Added to cart · '+cart.reduce((n,x)=>n+Number(x.qty||0),0)+' item(s) in your cart.';if(goCheckout){sessionStorage.setItem('leery_checkout_cart',JSON.stringify(cart));location.href='/checkout'}}
async function loadReviews(){
 const host=document.getElementById('reviewList'),summary=document.getElementById('reviewSummary');
 try{const data=await fetch('/api/products/'+id+'/reviews').then(r=>r.json());const count=Number(data.reviewCount||0),avg=Number(data.average||0);
 summary.innerHTML=count?'<div class="review-average"><strong>'+avg.toFixed(1)+'</strong>'+stars(avg)+'<span>'+count+' review'+(count===1?'':'s')+'</span></div>':'<div class="review-empty-summary"><b>No reviews yet</b><span>Be the first customer to share an honest review of this product.</span></div>';
 host.innerHTML=data.reviews.length?data.reviews.map(r=>'<article class="review-item"><div class="review-top"><b>'+esc(r.reviewerName||'Leery customer')+'</b><time>'+new Date(r.createdAt).toLocaleDateString()+'</time></div>'+stars(r.rating)+'<h3>'+esc(r.title)+'</h3><p>'+esc(r.body)+'</p></article>').join(''):'<div class="no-reviews">No customer reviews have been submitted for this product.</div>';
 }catch(e){summary.textContent='Reviews are temporarily unavailable.';host.innerHTML=''}
}
async function submitReview(e){
 e.preventDefault();const form=e.currentTarget,msg=document.getElementById('reviewMessage'),button=form.querySelector('button[type=submit]');
 const payload={rating:Number(form.elements.rating.value),title:form.elements.reviewTitle.value.trim(),body:form.elements.reviewBody.value.trim()};
 button.disabled=true;button.textContent='Submitting…';
 try{const r=await fetch('/api/products/'+id+'/reviews',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await r.json();if(!r.ok)throw new Error(data.error||'Could not submit review');msg.textContent='Your review has been published. Thank you for sharing your experience.';form.reset();await loadReviews();const all=await fetch('/api/products').then(x=>x.json());product=all.find(p=>Number(p.id)===id);const link=document.querySelector('.detail-rating');if(link)link.innerHTML=stars(product.rating)+' <b>'+Number(product.rating).toFixed(1)+'/5</b> <span>'+product.reviewCount+' customer reviews</span>';}catch(err){msg.textContent=err.message; if(err.message.toLowerCase().includes('sign in'))msg.textContent='Please sign in with a buyer account before submitting a review.';}finally{button.disabled=false;button.textContent='Submit review'}
}
boot();
