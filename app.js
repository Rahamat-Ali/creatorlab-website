window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
(function () { var s = document.createElement('script'); s.defer = true; s.src = '/_vercel/insights/script.js'; document.head.appendChild(s); })();

document.addEventListener('DOMContentLoaded',()=>{
 const q=document.getElementById('search'),c=document.getElementById('category');
 function filter(){const s=(q?.value||'').toLowerCase(),cat=c?.value||'All';
  document.querySelectorAll('[data-name]').forEach(el=>{
   const ok=el.dataset.name.toLowerCase().includes(s)&&(cat==='All'||el.dataset.cat===cat);
   el.style.display=ok?'':'none';});}
 q?.addEventListener('input',filter);c?.addEventListener('change',filter);
});
