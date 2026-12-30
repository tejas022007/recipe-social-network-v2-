let activeCategory="All",searchText="",wishlistOnly=false,currentProduct=null,modalQty=1;
const $=id=>document.getElementById(id);
function discount(p){return Math.round((1-p.price/p.mrp)*100)}
function cardHTML(p,i){return `<article class="productCard" style="--i:${i}" onclick="openProduct(${p.id})">
<div class="pImg"><img src="${p.image}" alt="${p.name}" style="filter:hue-rotate(${p.hue||0}deg)"><span class="tag">${p.tag}</span><span class="off">${discount(p)}% OFF</span>
<button class="heart ${wishlist.includes(p.id)?"on":""}" onclick="event.stopPropagation();toggleWish(${p.id},this)">${wishlist.includes(p.id)?"♥":"♡"}</button></div>
<div class="pBody"><div class="brand">${p.brand} • ${p.category}</div><h3>${p.name}</h3>
<div class="rating"><b>${p.rating} ★</b> <span>(${p.reviews.toLocaleString("en-IN")})</span></div>
<div class="price"><b>${money(p.price)}</b><s>${money(p.mrp)}</s></div><div class="delivery">🚚 FREE delivery • COD available</div>
<div class="cardBtns"><button class="addBtn" onclick="event.stopPropagation();addToCart(${p.id})">Add to Cart</button>
<button class="buyBtn" onclick="event.stopPropagation();addToCart(${p.id},1,true)">Buy Now</button></div></div></article>`}
function getFiltered(){let list=PRODUCTS.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(!wishlistOnly||wishlist.includes(p.id))&&(p.name+" "+p.brand+" "+p.category).toLowerCase().includes(searchText.toLowerCase()));
 const s=$("sortSelect").value;if(s==="low")list.sort((a,b)=>a.price-b.price);if(s==="high")list.sort((a,b)=>b.price-a.price);
 if(s==="rating")list.sort((a,b)=>b.rating-a.rating);if(s==="discount")list.sort((a,b)=>discount(b)-discount(a));return list}
function restartCascade(el){if(!el)return;el.classList.remove("cascade");void el.offsetWidth;el.classList.add("cascade")}
function renderProducts(cascade=true){const list=getFiltered();$("productGrid").innerHTML=list.map(cardHTML).join("");$("emptyMsg").hidden=list.length>0;
 $("resultTitle").textContent=wishlistOnly?"My Wishlist":(searchText?`Results for "${searchText}"`:activeCategory==="All"?"All Products":activeCategory);
 if(cascade)restartCascade($("productGrid"))}
function renderCategories(){$("catStrip").innerHTML=CATEGORIES.map((c,i)=>`<button style="--i:${i}" class="${activeCategory===c.name&&!wishlistOnly?"active":""}" onclick="setCategory('${c.name}')">${c.icon} ${c.name}</button>`).join("");
 $("catGrid").innerHTML=CATEGORIES.slice(1).concat(CATEGORIES[0]).map((c,i)=>`<button class="catCard" style="--i:${i}" onclick="setCategory('${c.name}')"><span>${c.icon}</span>${c.name}<small>${c.sub}</small></button>`).join("");
 restartCascade($("catStrip"));restartCascade($("catGrid"))}
function playTabAnimation(){const m=$("mainContent");m.classList.remove("tabEnter");void m.offsetWidth;m.classList.add("tabEnter");
 restartCascade($("productGrid"));restartCascade($("dealRow"));restartCascade($("catGrid"))}
function setCategory(c){activeCategory=c;wishlistOnly=false;closeSearch();renderCategories();renderProducts();scrollToProducts()}
function showWishlist(){wishlistOnly=true;renderCategories();renderProducts();scrollToProducts();if(!wishlist.length)toast("Wishlist is empty. Tap ♡ on any product")}

/* ---------- Bottom pill: sliding indicator, Telegram/iOS style ---------- */
function movePillIndicator(btn){const ind=$("pillIndicator");if(!ind||!btn)return;
 ind.style.width=btn.offsetWidth+"px";
 ind.style.transform=`translateX(${btn.offsetLeft-7}px)`}
function setActiveNav(btn){if(!btn||!btn.closest(".bottomPill"))return;
 document.querySelectorAll(".bottomPill button").forEach(b=>b.classList.remove("active"));
 btn.classList.add("active");movePillIndicator(btn)}
function initPill(){const active=document.querySelector(".bottomPill button.active");movePillIndicator(active)}
window.addEventListener("resize",initPill);window.addEventListener("load",initPill);

function scrollToProducts(btn){setActiveNav(btn);$("productsSection").scrollIntoView({behavior:"smooth"});
 setTimeout(()=>restartCascade($("productGrid")),260)}
function goHome(btn){setActiveNav(btn);activeCategory="All";wishlistOnly=false;searchText="";$("searchInput").value="";
 renderCategories();renderProducts(false);window.scrollTo({top:0,behavior:"smooth"});playTabAnimation()}

/* ---------- Search opening: pill expands into professional popup ---------- */
function openSearch(){document.body.classList.add("search-open")}
function closeSearch(){document.body.classList.remove("search-open");const i=$("searchInput");if(document.activeElement===i)i.blur()}
function focusSearch(btn){setActiveNav(btn);window.scrollTo({top:0,behavior:"smooth"});
 setTimeout(()=>{openSearch();$("searchInput").focus({preventScroll:true})},330)}
function setSearchTerm(term){$("searchInput").value=term;searchText=term;wishlistOnly=false;renderProducts();closeSearch();scrollToProducts()}
function submitSearch(){searchText=$("searchInput").value.trim();wishlistOnly=false;renderProducts();closeSearch();scrollToProducts()}

/* ---------- Profile / Settings panels: grow from their own button ---------- */
function openOverlay(){$("overlay").classList.add("open")}
function closeAll(){$("overlay").classList.remove("open");$("cartDrawer").classList.remove("open");
 document.querySelectorAll(".modalWrap,.panelWrap").forEach(m=>m.classList.remove("open"))}
function openCart(btn){setActiveNav(btn);closeAll();closeSearch();renderCart();openOverlay();
 requestAnimationFrame(()=>$("cartDrawer").classList.add("open"))}
function openProfile(btn,fromBottom=false){setActiveNav(btn);closeAll();closeSearch();updateBadges();renderOrders();
 const w=$("profileModal");w.classList.toggle("fromBottom",!!fromBottom);
 requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add("open")))}
function openSettings(){closeAll();closeSearch();const w=$("settingsModal");w.classList.remove("fromBottom");
 requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add("open")))}
function renderOrders(){$("orderList").innerHTML=orders.length?"<h4>My Orders</h4>"+orders.slice().reverse().map(o=>`<div class="orderItem"><b>${o.id}</b> • ${money(o.total)}<br><span style="color:var(--muted)">${o.items} item(s) • ${o.date} • Confirmed ✓</span></div>`).join(""):""}

/* ---------- Product popup ---------- */
function openProduct(id){currentProduct=PRODUCTS.find(p=>p.id===id);modalQty=1;const p=currentProduct;
 $("productModalBox").innerHTML=`<button class="closeX" onclick="closeAll()">✕</button><img class="modalImg" src="${p.image}" style="filter:hue-rotate(${p.hue||0}deg)">
 <div class="modalDetails"><div class="brand staggerItem" style="--i:0">${p.brand} • ${p.category}</div><h2 class="staggerItem" style="--i:1">${p.name}</h2>
 <div class="rating staggerItem" style="--i:2"><b>${p.rating} ★</b> <span>${p.reviews.toLocaleString("en-IN")} ratings</span></div>
 <div class="price staggerItem" style="--i:3"><b style="font-size:30px">${money(p.price)}</b><s>${money(p.mrp)}</s> <span style="color:#087443;font-weight:900">${discount(p)}% OFF</span></div>
 <p class="muted staggerItem" style="--i:4">${p.desc}</p><div class="highlight staggerItem" style="--i:5">✓ FREE delivery above ₹499<br>✓ 7-day easy returns<br>✓ Cash on Delivery available<br>✓ 1-year brand warranty*</div>
 <div class="staggerItem" style="--i:6;display:flex;gap:12px;align-items:center;margin:18px 0"><b>Quantity</b><span class="qty"><button onclick="modalQtyChange(-1)">−</button><span id="modalQty">1</span><button onclick="modalQtyChange(1)">+</button></span></div>
 <div class="cardBtns staggerItem" style="--i:7"><button class="addBtn" onclick="addToCart(${p.id},modalQty)">Add to Cart</button><button class="buyBtn" onclick="closeAll();addToCart(${p.id},modalQty,true)">Buy Now</button></div></div>`;
 closeAll();requestAnimationFrame(()=>requestAnimationFrame(()=>$("productModal").classList.add("open")))}
function modalQtyChange(d){modalQty=Math.max(1,modalQty+d);$("modalQty").textContent=modalQty}
function openCheckout(){if(!cart.length)return toast("Cart is empty");closeAll();const t=cartTotal(),d=t>=499?0:49;
 $("checkoutTotal").innerHTML=`<div class="billRow"><span>Items (${cartQty()})</span><span>${money(t)}</span></div><div class="billRow"><span>Delivery</span><span>${d?money(d):"FREE"}</span></div><div class="billRow total"><span>Total</span><span>${money(t+d)}</span></div>`;
 requestAnimationFrame(()=>$("checkoutModal").classList.add("open"))}
function placeOrder(e){e.preventDefault();const total=cartTotal()+(cartTotal()>=499?0:49);
 orders.push({id:"ORD"+Date.now().toString().slice(-6),total,items:cartQty(),date:new Date().toLocaleDateString("en-IN")});
 localStorage.setItem("shopora_orders",JSON.stringify(orders));cart=[];saveCart();
 document.querySelector("#checkoutModal .modal").innerHTML=`<div style="text-align:center;padding:26px"><div class="successCheck" style="font-size:74px">✅</div><h2>Order placed successfully!</h2><p class="muted">Thank you for shopping with Shopora.<br>Delivery expected in 2-3 days.</p><button class="primary wide" onclick="location.reload()">Continue Shopping</button></div>`}

/* ---------- Theme: colour crossfade + ripple from tapped card ---------- */
function setTheme(t,event){document.documentElement.dataset.theme=t;localStorage.setItem("shopora_theme",t);
 document.querySelectorAll("[data-theme-btn]").forEach(b=>b.classList.toggle("active",b.dataset.themeBtn===t));
 if(event){const r=$("themeRipple");r.style.left=event.clientX+"px";r.style.top=event.clientY+"px";
  r.animate([{transform:"translate(-50%,-50%) scale(0)",opacity:.20},
             {transform:"translate(-50%,-50%) scale(1)",opacity:0}],
            {duration:820,easing:"cubic-bezier(.22,1,.36,1)"})}
 if(event)toast("Theme changed: "+t)}
let snowTimer=null;
function toggleSnow(on){localStorage.setItem("shopora_snow",on?"1":"0");clearInterval(snowTimer);$("snowLayer").innerHTML="";
 if(!on)return;snowTimer=setInterval(()=>{const s=document.createElement("span");s.className="snowFlake";s.textContent="❄";
 s.style.left=Math.random()*100+"vw";s.style.fontSize=(7+Math.random()*7)+"px";s.style.opacity=.4+Math.random()*.5;
 s.style.animationDuration=(6+Math.random()*5)+"s";$("snowLayer").appendChild(s);setTimeout(()=>s.remove(),11000)},320)}
let toastTimer;
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.remove("show");void t.offsetWidth;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2600)}
function tickCountdown(){const now=new Date(),end=new Date();end.setHours(23,59,59,999);let s=Math.max(0,Math.floor((end-now)/1000));
 const h=String(Math.floor(s/3600)).padStart(2,"0"),m=String(Math.floor(s%3600/60)).padStart(2,"0"),sec=String(s%60).padStart(2,"0");
 $("countdown").textContent=`${h}:${m}:${sec}`}

/* ---------- Events ---------- */
$("searchInput").addEventListener("focus",openSearch);
$("searchInput").addEventListener("click",openSearch);
$("searchInput").addEventListener("input",e=>{searchText=e.target.value.trim();wishlistOnly=false;renderProducts()});
$("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")submitSearch()});
document.addEventListener("click",e=>{if(document.body.classList.contains("search-open")&&!e.target.closest("#searchShell")&&!e.target.closest("#bottomPill"))closeSearch()});
$("sortSelect").addEventListener("change",()=>renderProducts());
document.querySelectorAll(".modalWrap").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeAll()}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeAll();closeSearch()}});
let scrollTicking=false;
window.addEventListener("scroll",()=>{if(scrollTicking)return;scrollTicking=true;
 requestAnimationFrame(()=>{$("siteHeader").classList.toggle("scrolled",window.scrollY>26);scrollTicking=false})},{passive:true});

setTheme(localStorage.getItem("shopora_theme")||"emerald");
if(localStorage.getItem("shopora_snow")==="1"){$("snowToggle").checked=true;toggleSnow(true)}
renderCategories();renderProducts(false);
$("dealRow").innerHTML=[...PRODUCTS].sort((a,b)=>discount(b)-discount(a)).slice(0,6).map(cardHTML).join("");
renderCart();updateBadges();playTabAnimation();initPill();
tickCountdown();setInterval(tickCountdown,1000);