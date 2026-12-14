(function(){
var D=document,R=D.documentElement.getAttribute('data-root')||'',C=window.CATALOG||{};
function get(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return window['_'+k]||{}}}
function set(k,v){window['_'+k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function money(n){return '$'+n.toFixed(2)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function toast(t){var e=D.createElement('div');e.className='st-toast';e.setAttribute('role','status');e.textContent=t;D.body.appendChild(e);setTimeout(function(){e.remove()},4000)}
function items(){var c=get('cart');return Object.keys(c).filter(function(i){return C[i]}).map(function(i){return {id:i,q:c[i],p:C[i]}})}
function total(){return items().reduce(function(a,x){return a+x.q*x.p.price},0)}
function add(id,q){if(!C[id])return;var c=get('cart');c[id]=(c[id]||0)+q;set('cart',c);draw();toast('“'+C[id].name+'” added to your cart')}
function rows(edit){return items().map(function(x){return '<tr class="cart_item">'+(edit?'<td class="product-remove"><a href="#" class="remove" data-rm="'+x.id+'" aria-label="Remove">×</a></td><td class="product-thumbnail"><img src="'+R+x.p.img+'" alt="" width="90"></td>':'')+'<td class="product-name"><a href="'+R+x.p.url+'">'+esc(x.p.name)+'</a></td><td>'+(edit?'<input type="number" class="input-text qty" min="1" value="'+x.q+'" data-q="'+x.id+'" aria-label="Quantity">':'× '+x.q)+'</td><td class="product-subtotal">'+money(x.q*x.p.price)+'</td></tr>'}).join('')}
function draw(){
 var n=items().reduce(function(a,x){return a+x.q},0);
 D.querySelectorAll('.ltx-cart .count,.cart-contents .count,.ltx-cart .cart-count').forEach(function(e){e.textContent=n});
 var box=D.getElementById('st-cart');if(box)box.innerHTML=n?'<table class="shop_table cart woocommerce-cart-form__contents"><tbody>'+rows(1)+'</tbody></table><div class="cart-collaterals"><div class="cart_totals"><h2>Cart totals</h2><table class="shop_table"><tr class="order-total"><th>Total</th><td>'+money(total())+'</td></tr></table><a class="checkout-button button alt" href="'+R+'checkout/index.html">Proceed to checkout</a></div></div>':'<p class="cart-empty woocommerce-info">Your cart is currently empty.</p><p class="return-to-shop"><a class="button" href="'+R+'shop/index.html">Return to shop</a></p>';
 var o=D.getElementById('st-order');if(o)o.innerHTML=n?'<table class="shop_table"><tbody>'+rows()+'</tbody><tfoot><tr class="order-total"><th colspan="2">Total</th><td>'+money(total())+'</td></tr></tfoot></table>':'<p>Your cart is empty.</p>';
}
D.addEventListener('click',function(e){
 var a=e.target.closest('[data-rm],[data-add],.add_to_cart_button,[data-off]');if(!a)return;e.preventDefault();
 if(a.hasAttribute('data-off'))toast('This feature needs a server and is not available in the static site.');
 else if(a.dataset.rm){var c=get('cart');delete c[a.dataset.rm];set('cart',c);draw()}
 else add(a.dataset.add||a.dataset.product_id,1);
});
D.addEventListener('change',function(e){
 if(e.target.dataset.q){var c=get('cart');c[e.target.dataset.q]=Math.max(1,parseInt(e.target.value,10)||1);set('cart',c);draw()}
});
D.addEventListener('submit',function(e){
 var f=e.target;
 if(f.querySelector('[name=s]'))  {e.preventDefault();location.href=R+'search.html?s='+encodeURIComponent(f.querySelector('[name=s]').value);return}
 var b=f.querySelector('[name="add-to-cart"]');
 if(b&&f.matches('.cart')){e.preventDefault();var q=f.querySelector('.qty');add(b.value,Math.max(1,parseInt(q&&q.value,10)||1));return}
 if(f.matches('.woocommerce-ordering'))return e.preventDefault();
 e.preventDefault();e.stopImmediatePropagation();
 if(!f.reportValidity())return;
 toast('Form is valid, but nothing was sent: this static site has no backend.');
},true);
D.addEventListener('DOMContentLoaded',function(){
 draw();
 var sel=D.querySelector('.woocommerce-ordering select'),ul=D.querySelector('ul.products');
 if(sel&&ul){sel.onchange=null;if(window.jQuery)jQuery(sel).closest('form').off('change');
  var orig=[].slice.call(ul.children);
  sel.addEventListener('change',function(){var v=sel.value;
   function val(li){var c=C[(li.className.match(/post-(\d+)/)||[])[1]]||{};return /price/.test(v)?c.price||0:v==='date'?+((li.className.match(/post-(\d+)/)||[])[1]||0):0}
   orig.slice().sort(function(a,b){return v==='price'?val(a)-val(b):val(b)-val(a)}).forEach(function(li){ul.appendChild(li)})})}
 var out=D.getElementById('st-search');
 if(out){var s=(new URLSearchParams(location.search).get('s')||'').trim().toLowerCase();
  var hit=(window.SEARCH||[]).filter(function(p){return s&&(p.t+' '+p.x).toLowerCase().indexOf(s)>-1});
  out.innerHTML='<h2>Search results for “'+esc(s)+'”</h2>'+(hit.length?'<ul>'+hit.map(function(p){return '<li><a href="'+R+p.u+'">'+esc(p.t)+'</a></li>'}).join('')+'</ul>':'<p>Nothing found.</p>')}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)D.documentElement.classList.add('st-calm');
});
})();
