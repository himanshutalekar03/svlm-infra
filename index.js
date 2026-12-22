const WA_NUMBER='919370598803';
const INSTAGRAM_URL='https://www.instagram.com/svlm_solar'; // e.g. 'https://www.instagram.com/your_handle/'

document.addEventListener('DOMContentLoaded',()=>{
  if(window.AOS){AOS.init({duration:800,once:true,offset:80,disable:()=>matchMedia('(prefers-reduced-motion: reduce)').matches})}
  else{document.querySelectorAll('[data-aos]').forEach(e=>e.removeAttribute('data-aos'))}
  const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
  if(INSTAGRAM_URL)document.querySelectorAll('[data-instagram]').forEach(a=>{a.href=INSTAGRAM_URL;a.hidden=false});
});
const hamburger=document.querySelector('.hamburger'),navLinks=document.querySelector('.nav-links');
const setMenu=o=>{navLinks.classList.toggle('active',o);hamburger.setAttribute('aria-expanded',o);hamburger.setAttribute('aria-label',o?'Close menu':'Open menu')};
hamburger.addEventListener('click',()=>setMenu(!navLinks.classList.contains('active')));
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('resize',()=>{if(innerWidth>900)setMenu(false)});
const navbar=document.querySelector('.navbar');
addEventListener('scroll',()=>{const s=scrollY>50;navbar.style.padding=s?'10px 0':'15px 0'},{passive:true});
const modal=document.getElementById('quoteModal');
function openQuoteModal(service){const sel=document.getElementById('modalService');sel.value='';if(service)[...sel.options].forEach(o=>{if(o.text===service||o.value===service)sel.value=o.value||o.text});modal.style.display='block';modal.querySelector('input').focus()}
function closeQuoteModal(){modal.style.display='none'}
modal.addEventListener('click',e=>{if(e.target===modal)closeQuoteModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeQuoteModal();setMenu(false)}});
document.querySelectorAll('form[data-wa]').forEach(f=>f.addEventListener('submit',e=>{
  e.preventDefault();if(!f.reportValidity())return;
  const L=['Hello SVLM Infra, I would like to enquire.'];
  new FormData(f).forEach((v,k)=>{if(String(v).trim())L.push(k+': '+String(v).trim())});
  window.open('https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(L.join('\n')),'_blank','noopener');
  f.reset();closeQuoteModal();
}));
(()=>{const t=document.querySelector('.city-track');if(!t||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
[...t.children].forEach(li=>{const c=li.cloneNode(true);c.setAttribute('aria-hidden','true');t.appendChild(c)});t.classList.add('run')})();
