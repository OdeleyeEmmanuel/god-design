document.addEventListener('DOMContentLoaded',()=>{
  godUpdateCount();
  const grid=document.getElementById('product-grid'); if(!grid)return;
  grid.innerHTML=GOD_PRODUCTS.map((p,i)=>`<article class="product-card" data-id="${p.id}">
    <div class="product-image ${p.id==='visor'?'cap-image':''}"><img src="${godImage(p,p.colors[0])}" alt="${godEscape(p.name)}" loading="${i<2?'eager':'lazy'}"><span class="image-tag">COLLECTION 001</span><span class="image-index">0${i+1}</span></div>
    <div class="product-info"><div><p class="product-type">${p.type}</p><h3>${p.name}</h3></div><strong class="product-price">${godMoney(p.price)}</strong></div>
    <p class="product-desc">${p.description}</p>
    <div class="quick-controls"><label>COLOUR<select class="color-select" aria-label="Choose ${p.name} colour">${p.colors.map(c=>`<option>${c}</option>`).join('')}</select></label><label>SIZE<select class="size-select" aria-label="Choose ${p.name} size">${p.sizes.map(s=>`<option>${s}</option>`).join('')}</select></label></div>
    <div class="card-actions"><button class="add-button" type="button">ADD TO BAG <span>＋</span></button><a href="cart.html" class="view-bag">VIEW BAG ↗</a></div>
    ${p.id==='tank'?'<p class="limited-note">White colourway — limited release.</p>':''}
  </article>`).join('');
  grid.querySelectorAll('.product-card').forEach(card=>{
    const p=GOD_PRODUCTS.find(x=>x.id===card.dataset.id),img=card.querySelector('img'),color=card.querySelector('.color-select'),tag=card.querySelector('.image-tag');
    const refresh=()=>{img.src=godImage(p,color.value);const limited=color.value==='White'&&(p.id==='tank'||p.id==='set');tag.textContent=limited?'LIMITED RELEASE':'COLLECTION 001';tag.classList.toggle('limited-tag',limited);};
    color.addEventListener('change',refresh);
    card.querySelector('.add-button').addEventListener('click',()=>godAdd(p.id,color.value,card.querySelector('.size-select').value));
  });
});
