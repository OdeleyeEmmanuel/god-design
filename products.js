/* GOD DESIGN — Collection 001. Public catalogue; never treat browser prices as payment authority. */
const GOD_PRODUCTS = [
 {id:'shorts',name:'The Signature Shorts',type:'SHORTS',description:'An easy everyday fit with contrast red detailing and a distinctive branded finish.',image:'shorts-black-cut.png',images:{Black:'shorts-black-cut.png',Ash:'shorts-ash-cut.png'},colors:['Black','Ash'],sizes:['S','M','L','XL','XXL'],price:39899,details:'Elasticated waist · Red drawcord · Contrast side detailing'},
 {id:'tank',name:'The Contrast Tank',type:'TANK TOP',description:'A clean athletic silhouette with a distinctive GOD DESIGN emblem and contrast binding.',image:'tank-white-cut.png',images:{White:'tank-white-cut.png',Black:'tank-black-cut.png',Ash:'tank-ash-cut.png'},colors:['White','Black','Ash'],sizes:['S','M','L','XL','XXL'],price:44989,details:'Sleeveless silhouette · Contrast neckline and armhole trim · Front emblem'},
 {id:'cap',name:'The Signature Cap',type:'HEADWEAR',description:'The finishing piece. Embroidered GOD DESIGN identity in two colourways.',image:'red-visor-product-cut.png',images:{Red:'red-visor-product-cut.png',Black:'black-visor-product-cut.png'},colors:['Red','Black'],sizes:['Adjustable'],price:24599,details:'Adjustable fit · Embroidered GOD DESIGN branding'}
];
const GOD_WA_NUMBER='2349165386455';
// localStorage is scoped by browser origin + browser profile/device. No cart is sent to a server.
// Do not import legacy keys: older deployments may have stored stale/shared cart data.
const GOD_CART_KEY='godDesignPrivateCartV4';
const GOD_USD_RATE=1387.89;
function godImage(product,color){return (product.images&&product.images[color])||product.image;}
function godLineKey(id,color,size){return[id,color,size].join('::');}
function godReadCart(){
 try {
  const raw=JSON.parse(localStorage.getItem(GOD_CART_KEY)||'[]');
  if(!Array.isArray(raw))return [];
  return raw.map(x=>{
   if(!x||typeof x!=='object')return null;
   const p=GOD_PRODUCTS.find(v=>v.id===x.id); if(!p)return null;
   if(!p.colors.includes(x.color)||!p.sizes.includes(x.size))return null;
   const qty=Number(x.qty); if(!Number.isSafeInteger(qty)||qty<1)return null;
   return {key:godLineKey(p.id,x.color,x.size),id:p.id,name:p.name,color:x.color,size:x.size,qty:Math.min(99,qty),image:godImage(p,x.color),price:p.price};
  }).filter(Boolean);
 } catch(e){return [];}
}
function godSaveCart(cart){
 const clean=(Array.isArray(cart)?cart:[]).map(x=>{const p=GOD_PRODUCTS.find(v=>v.id===x.id);if(!p||!p.colors.includes(x.color)||!p.sizes.includes(x.size))return null;const qty=Math.max(1,Math.min(99,Math.floor(Number(x.qty)||1)));return{key:godLineKey(p.id,x.color,x.size),id:p.id,name:p.name,color:x.color,size:x.size,qty,image:godImage(p,x.color),price:p.price};}).filter(Boolean);
 try{localStorage.setItem(GOD_CART_KEY,JSON.stringify(clean));}catch(e){godToast('Your browser could not save this bag. Check available storage.');}
 godUpdateCount();window.dispatchEvent(new Event('godcartchange'));
}
function godUpdateCount(){const n=godReadCart().reduce((s,x)=>s+x.qty,0);document.querySelectorAll('[data-cart-count],#nav-count').forEach(el=>el.textContent=n);}
function godEscape(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function godMoney(v){return'₦'+Number(v||0).toLocaleString('en-NG');}
function godUSD(v){return'≈ $'+(Number(v||0)/GOD_USD_RATE).toFixed(2);}
function godToast(msg){const el=document.getElementById('toast');if(!el)return;el.textContent=msg;el.classList.add('show');clearTimeout(window.godToastTimer);window.godToastTimer=setTimeout(()=>el.classList.remove('show'),2200);}
function godAdd(id,color,size){const p=GOD_PRODUCTS.find(x=>x.id===id);if(!p||!p.colors.includes(color)||!p.sizes.includes(size))return;const c=godReadCart(),key=godLineKey(id,color,size),found=c.find(x=>x.key===key);if(found)found.qty=Math.min(99,found.qty+1);else c.push({key,id,name:p.name,color,size,qty:1,image:godImage(p,color),price:p.price});godSaveCart(c);godToast('Added to your bag');}
function godTotal(c){return c.reduce((s,x)=>s+(Number(x.price)||0)*x.qty,0);}
document.addEventListener('DOMContentLoaded',godUpdateCount);
window.addEventListener('storage',e=>{if(e.key===GOD_CART_KEY)godUpdateCount();});
window.addEventListener('godcartchange',godUpdateCount);
