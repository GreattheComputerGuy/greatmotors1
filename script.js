document.addEventListener('DOMContentLoaded', function(){

  document.querySelectorAll('.site-search').forEach(form=>{
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const q = form.querySelector('input[type="search"]').value.trim().toLowerCase();
      if(!q) { alert('Please type a search term.'); return; }
      const items = document.querySelectorAll('[data-name]');
      if(items.length){
        items.forEach(it=>{
          const name = it.dataset.name.toLowerCase();
          it.style.display = name.includes(q) ? '' : 'none';
        });
        window.scrollTo({top: 220, behavior:'smooth'});
      } else {
        alert('No product list on this page. Try the Products page.');
      }
    });
  });

  const modal = document.getElementById('image-modal');
  if(modal){
    const imgBody = modal.querySelector('.modal-body img');
    document.querySelectorAll('.img-popup').forEach(img=>{
      img.addEventListener('click', ()=>{
        imgBody.src = img.src || img.dataset-src;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      });
    });
    modal.addEventListener('click', (e)=>{
      if(e.target === modal || e.target.classList.contains('close-modal')){
        modal.style.display = 'none';
        document.body.style.overflow = '';
      }
    });
  }

  const backTop = document.getElementById('back-top');
  if(backTop){
    backTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
    window.addEventListener('scroll', ()=>{
      if(window.scrollY > 300) backTop.style.display = 'block';
      else backTop.style.display = 'none';
    });
  }

  const applyFilterBtn = document.getElementById('apply-filter');
  if(applyFilterBtn){
    applyFilterBtn.addEventListener('click', ()=>{
      const model = document.getElementById('filter-model').value.toLowerCase();
      const maxPrice = parseInt(document.getElementById('filter-max').value || '999999',10);
      document.querySelectorAll('.car-card, .product-card').forEach(card=>{
        const cModel = (card.dataset.model||'').toLowerCase();
        const price = parseInt((card.dataset.price||'0').replace(/[^0-9]/g,''),10);
        const modelMatch = !model || cModel.includes(model);
        const priceMatch = isNaN(price) ? true : price <= maxPrice;
        card.style.display = (modelMatch && priceMatch) ? '' : 'none';
      });
    });
  }

  document.querySelectorAll('.buy-btn').forEach(btn=>{
    btn.addEventListener('click', async (e)=>{
      const card = e.target.closest('[data-name]');
      const name = card ? card.dataset.name : 'product';
      showPurchaseToast(name);
    });
  });

  function showPurchaseToast(name){
    let toast = document.getElementById('purchase-toast');
    if(!toast) return;
    toast.querySelector('.t-text').textContent = `Purchased — ${name}`;
    toast.classList.add('p-show');

    for(let i=0;i<18;i++){
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = (50 + (Math.random()*240-120)) + 'px';
      piece.style.background = ['#ff6b35','#ffd166','#06d6a0','#118ab2','#8338ec'][Math.floor(Math.random()*5)];
      piece.style.top = '0px';
      toast.appendChild(piece);
      setTimeout(()=> piece.remove(), 1200);
    }
    setTimeout(()=> toast.classList.remove('p-show'), 1800);
  }


  const prodSearch = document.getElementById('product-search');
  if(prodSearch){
    prodSearch.addEventListener('input', ()=>{
      const q = prodSearch.value.trim().toLowerCase();
      document.querySelectorAll('.product-card').forEach(card=>{
        const name = card.dataset.name.toLowerCase();
        card.style.display = name.includes(q) ? '' : 'none';
      });
    });
  }

});