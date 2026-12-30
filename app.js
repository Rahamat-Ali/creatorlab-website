
document.addEventListener('DOMContentLoaded',()=>{
 const q=document.getElementById('search'),c=document.getElementById('category');
 function filter(){const s=(q?.value||'').toLowerCase(),cat=c?.value||'All';
  document.querySelectorAll('[data-name]').forEach(el=>{
   const ok=el.dataset.name.toLowerCase().includes(s)&&(cat==='All'||el.dataset.cat===cat);
   el.style.display=ok?'':'none';});}
 q?.addEventListener('input',filter);c?.addEventListener('change',filter);
});
