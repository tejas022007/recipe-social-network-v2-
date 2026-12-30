let cart=JSON.parse(localStorage.getItem("shopora_cart")||"[]");
let wishlist=JSON.parse(localStorage.getItem("shopora_wishlist")||"[]");
let orders=JSON.parse(localStorage.getItem("shopora_orders")||"[]");
const money=n=>"₹"+n.toLocaleString("en-IN");
function saveCart(){localStorage.setItem("shopora_cart",JSON.stringify(cart));updateBadges();renderCart()}
function cartQty(){return cart.reduce((a,i)=>a+i.qty,0)}
function cartTotal(){return cart.reduce((a,i)=>{const p=PRODUCTS.find(x=>x.id===i.id);return a+(p?p.price*i.qty:0)},0)}
function updateBadges(){["cartBadge","cartBadge2"].forEach(id=>{const e=document.getElementById(id);if(e)e.textContent=cartQty()});
 const c=document.getElementById("cartCount");if(c)c.textContent=cartQty()?`(${cartQty()} items)`:"";
 const c2=document.getElementById("cartCount2");if(c2)c2.textContent=cartQty();
 const w=document.getElementById("wishCount");if(w)w.textContent=wishlist.length;
 const o=document.getElementById("orderCount");if(o)o.textContent=orders.length;}
function addToCart(id,qty=1,open=false){const item=cart.find(i=>i.id===id);if(item)item.qty+=qty;else cart.push({id,qty});saveCart();
 ["cartBadge","cartBadge2"].forEach(bid=>{const e=document.getElementById(bid);if(e){e.classList.remove("popBadge");void e.offsetWidth;e.classList.add("popBadge")}});
 toast("Added to cart ✓");if(open)openCart()}
function changeQty(id,d){const item=cart.find(i=>i.id===id);if(!item)return;item.qty+=d;if(item.qty<1)cart=cart.filter(i=>i.id!==id);saveCart()}
function removeItem(id){cart=cart.filter(i=>i.id!==id);saveCart()}
function toggleWish(id,btn){const on=wishlist.includes(id);
 if(on){wishlist=wishlist.filter(x=>x!==id);toast("Removed from wishlist")}else{wishlist.push(id);toast("Saved to wishlist ♡")}
 localStorage.setItem("shopora_wishlist",JSON.stringify(wishlist));updateBadges();
 if(btn){btn.classList.toggle("on",!on);btn.textContent=!on?"♥":"♡";btn.classList.remove("pop");void btn.offsetWidth;btn.classList.add("pop")}
 if(typeof wishlistOnly!=="undefined"&&wishlistOnly)setTimeout(()=>renderProducts(),420)}
function renderCart(){const box=document.getElementById("cartItems"),foot=document.getElementById("cartFoot");if(!box)return;
 if(!cart.length){box.innerHTML='<div class="empty"><div style="font-size:52px">🛒</div><h3>Your cart is empty</h3><p>Add something you love.</p><button class="primary" onclick="closeAll();scrollToProducts()">Start Shopping</button></div>';foot.innerHTML="";return}
 box.innerHTML=cart.map(i=>{const p=PRODUCTS.find(x=>x.id===i.id);return `<div class="cartItem"><img src="${p.image}" style="filter:hue-rotate(${p.hue||0}deg)"><div><h4>${p.name}</h4><b>${money(p.price)}</b> <s style="color:var(--muted)">${money(p.mrp)}</s><div style="margin-top:9px"><span class="qty"><button onclick="changeQty(${p.id},-1)">−</button>${i.qty}<button onclick="changeQty(${p.id},1)">+</button></span></div></div><button onclick="removeItem(${p.id})" style="border:0;background:none">🗑</button></div>`}).join("");
 const total=cartTotal(),delivery=total>=499?0:49;
 foot.innerHTML=`<div class="billRow"><span>Subtotal</span><span>${money(total)}</span></div><div class="billRow"><span>Delivery</span><span>${delivery?money(delivery):"FREE"}</span></div><div class="billRow total"><span>Total</span><span>${money(total+delivery)}</span></div><button class="primary wide" onclick="openCheckout()">Proceed to Checkout →</button>`;}