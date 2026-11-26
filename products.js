/* GOD DESIGN — Collection 001 catalogue */
const GOD_PRODUCTS = [
  {id:'tank',name:'Signature Tank Top',type:'TOP',description:'A clean athletic silhouette finished with the GOD DESIGN message.',image:'tank-black-cut.png',colors:['Black','White','Ash'],details:'Premium combed cotton jersey · 95% cotton / 5% elastane · 220–240 GSM',sizes:['S','M','L','XL','XXL'],kind:'individual',price:44989},
  {id:'shorts',name:'Signature Shorts',type:'SHORTS',description:'An easy everyday fit with contrast detailing and branded finish.',image:'shorts-black-cut.png',colors:['Black','Ash'],details:'Premium cotton–polyester interlock · 65% cotton / 35% polyester · 220–280 GSM',sizes:['S','M','L','XL','XXL'],kind:'individual',price:39899},
  {id:'visor',name:'GOD DESIGN Cap',type:'HEADWEAR',description:'A minimal branded finishing piece for the collection.',image:'sun-visor-product-cut.png',colors:['Black'],details:'Adjustable branded headwear.',sizes:['Adjustable'],kind:'individual',price:24599},
  {id:'set',name:'The Coordinated Set',type:'TOP + SHORTS',description:'The Signature Tank Top and matching Shorts, designed to work together.',image:'black-coordinated-set-cut.png',colors:['Black','Ash'],details:'Includes one tank top and one matching pair of shorts. Select one shared colour and size.',sizes:['S','M','L','XL','XXL'],kind:'set',price:84888}
];
const GOD_WA_NUMBER = '2348074228832';
const GOD_CART_KEY = 'godDesignPreorderCartV2';
const GOD_PAYMENT = {bank:'OPay',account:'8124183781',name:'Effiong Joshua'};
const GOD_COLOR_IMAGES = {Black:'black-coordinated-set-cut.png',Ash:'ash-coordinated-set-cut.png'};
function godImage(product,color){if(product.id==='set')return GOD_COLOR_IMAGES[color]||product.image;if(product.id==='tank')return 'tank-'+color.toLowerCase()+'-cut.png';if(product.id==='shorts')return 'shorts-'+color.toLowerCase()+'-cut.png';return product.id==='visor'?'sun-visor-product-cut.png':product.image;}
function godLineKey(id,color,size){return [id,color,size].join('::')}
function godReadCart(){try{const raw=JSON.parse(localStorage.getItem(GOD_CART_KEY)||localStorage.getItem('godDesignPreorderCartV1')||'[]');if(!Array.isArray(raw))return[];return raw.map(x=>{const p=GOD_PRODUCTS.find(v=>v.id===x.id);if(!p)return null;const color=p.colors.includes(x.color)?x.color:p.colors[0];const size=p.sizes.includes(x.size)?x.size:p.sizes[0];const qty=Math.max(1,Math.min(99,Math.floor(Number(x.qty)||1)));return{key:godLineKey(p.id,color,size),id:p.id,name:p.name,color,size,qty,image:godImage(p,color),price:p.price}}).filter(Boolean)}catch(e){return[]}}
function godSaveCart(cart){localStorage.setItem(GOD_CART_KEY,JSON.stringify(cart));godUpdateCount()}
function godUpdateCount(){const count=godReadCart().reduce((n,x)=>n+x.qty,0);document.querySelectorAll('#nav-count').forEach(el=>el.textContent=count)}
function godEscape(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function godMoney(value){return '₦'+Number(value||0).toLocaleString('en-NG')}
function godToast(message){const el=document.getElementById('toast');if(!el)return;el.textContent=message;el.classList.add('show');clearTimeout(window.godToastTimer);window.godToastTimer=setTimeout(()=>el.classList.remove('show'),2200)}
function godAdd(productId,color,size,qty=1){const p=GOD_PRODUCTS.find(v=>v.id===productId);if(!p)return;const cart=godReadCart(),key=godLineKey(productId,color,size),found=cart.find(x=>x.key===key);if(found)found.qty+=qty;else cart.push({key,id:productId,name:p.name,color,size,qty,image:godImage(p,color),price:p.price});godSaveCart(cart);godToast('Added to your bag')}
function godTotal(cart){return cart.reduce((n,x)=>n+(Number(x.price)||GOD_PRODUCTS.find(p=>p.id===x.id)?.price||0)*x.qty,0)}
