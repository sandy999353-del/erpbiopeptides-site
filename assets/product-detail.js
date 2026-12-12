
(() => {
  const root=document.querySelector('[data-product-name]');
  const choice=document.getElementById('detail-sku');
  const form=document.querySelector('form[data-enquiry]');
  const wa=document.getElementById('detail-wa');
  const composition=document.getElementById('detail-composition');
  const image=document.querySelector('.detail-photo img.vial');
  const requested=new URLSearchParams(location.search).get('sku');
  if(requested && Array.from(choice.options).some(o=>o.value===requested)) choice.value=requested;
  function update(){
    const o=choice.selectedOptions[0], title=root.dataset.productName, detail=o.dataset.detail;
    form.elements.product.value=title;
    form.elements.sku.value=o.value;
    form.elements.specification.value=o.textContent;
    document.getElementById('enquiry-context').textContent=title+' · '+o.textContent;
    composition.hidden=!detail;
    composition.textContent=detail;
    if(image && root.dataset.category==='liquid' && /^(?:3|10)$/.test(o.dataset.size)) image.src='/assets/products/vial-'+o.dataset.size+'.webp';
    const msg=['Hello ERP Bio Peptides,','I would like a B2B quote or documentation for:',title,o.textContent,'','Organisation:','Destination:','Quantity:'].join('\n');
    wa.href='https://wa.me/85296044961?text='+encodeURIComponent(msg);
  }
  choice.addEventListener('change', update);
  update();
})();