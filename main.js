'use strict';

/* ============================================================
   COOKIE GATE — Obligatoire avant accès au portfolio
   ============================================================ */
function initCookieGate() {
  const status = localStorage.getItem('kc_cookies');
  const gate = document.getElementById('cookieGate');
  if (!gate) return;
  if (!status) {
    gate.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
}
function acceptCookies() {
  localStorage.setItem('kc_cookies', 'ok');
  const gate = document.getElementById('cookieGate');
  if (gate) {
    gate.style.opacity = '0';
    gate.style.transition = 'opacity .4s ease';
    setTimeout(() => { gate.classList.remove('show'); document.body.style.overflow = ''; }, 400);
  }
}
function refuseCookies() {
  localStorage.setItem('kc_cookies', 'refused');
  const gate = document.getElementById('cookieGate');
  if (gate) {
    gate.style.opacity = '0';
    gate.style.transition = 'opacity .4s ease';
    setTimeout(() => { gate.classList.remove('show'); document.body.style.overflow = ''; }, 400);
  }
}
window.acceptCookies = acceptCookies;
window.refuseCookies = refuseCookies;

/* ===== CURSOR ===== */
(function() {
  if ('ontouchstart' in window) return;
  const cursor = document.createElement('div');
  cursor.id = 'kc-cursor';
  cursor.innerHTML = '<div class="cur-dot"></div><div class="cur-ring"></div>';
  document.body.appendChild(cursor);
  const dot = cursor.querySelector('.cur-dot');
  const ring = cursor.querySelector('.cur-ring');
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{ mx=e.clientX;my=e.clientY;dot.style.transform=`translate(${mx-4}px,${my-4}px)`; });
  (function loop(){ rx+=(mx-rx)*.12;ry+=(my-ry)*.12;ring.style.transform=`translate(${rx-16}px,${ry-16}px)`;requestAnimationFrame(loop); })();
  document.addEventListener('mousedown',()=>cursor.classList.add('clicking'));
  document.addEventListener('mouseup',()=>cursor.classList.remove('clicking'));
  document.querySelectorAll('a,button,.tab,.c-card,.v-card,.sc-card,.pf-item,.cert-item').forEach(el=>{
    el.addEventListener('mouseenter',()=>cursor.classList.add('hovering'));
    el.addEventListener('mouseleave',()=>cursor.classList.remove('hovering'));
  });
})();

/* ===== PROGRESS ===== */
const bar = document.getElementById('progressBar');
function updateBar() {
  const h = document.documentElement.scrollHeight-window.innerHeight;
  if(bar) bar.style.transform=`scaleX(${h>0?window.scrollY/h:0})`;
}
window.addEventListener('scroll',updateBar,{passive:true});
updateBar();

/* ===== HAMBURGER ===== */
document.getElementById('hamburger')?.addEventListener('click',function(){
  this.classList.toggle('open');
  document.getElementById('navLinks').classList.toggle('open');
});

/* ===== REVEAL ===== */
const ro = new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('visible');ro.unobserve(e.target);}
}),{threshold:.07,rootMargin:'0px 0px -20px 0px'});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=`${(i%5)*.06}s`;ro.observe(el);});

/* ===== SKILL BARS ===== */
const bo = new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){
    const f=e.target.querySelector('.sbar-fill');
    if(f) setTimeout(()=>{f.style.width=e.target.dataset.level+'%';},180);
    bo.unobserve(e.target);
  }
}),{threshold:.3});
document.querySelectorAll('.sbar').forEach(b=>bo.observe(b));

/* ===== TABS ===== */
function switchTab(id, el) {
  const root = el.closest('main')||document;
  root.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  root.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
  el.classList.add('active');
  const panel = document.getElementById(id);
  if(panel){ panel.classList.add('active'); panel.querySelectorAll('.reveal:not(.visible)').forEach(r=>setTimeout(()=>r.classList.add('visible'),60)); }
}
window.switchTab = switchTab;

/* ===== TYPING ===== */
(function(){
  const el = document.getElementById('typedName');
  if(!el) return;
  const text = el.textContent.trim();
  el.textContent='';
  el.style.borderRight='3px solid #00c8f0';
  let i=0;
  const t=setInterval(()=>{el.textContent+=text[i++];if(i>=text.length){clearInterval(t);setTimeout(()=>el.style.borderRight='none',600);}},80);
})();

/* ===== CONTACT FORM ===== */
document.getElementById('contactForm')?.addEventListener('submit',e=>{
  e.preventDefault();
  const btn=e.target.querySelector('button[type="submit"]');
  const orig=btn.textContent;
  btn.textContent='Message envoyé ✓';btn.style.background='#22c55e';btn.disabled=true;
  setTimeout(()=>{btn.textContent=orig;btn.style.background='';btn.disabled=false;e.target.reset();},3000);
});

/* ===== LIGHTBOX ===== */
const lb=document.getElementById('lightbox');
const lbImg=document.getElementById('lbImg');
function openLightbox(src){if(!lb||!lbImg)return;lbImg.src=src;lb.classList.add('open');document.body.style.overflow='hidden';}
function closeLightbox(){lb?.classList.remove('open');document.body.style.overflow='';}
window.openLightbox=openLightbox;
window.closeLightbox=closeLightbox;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeLightbox();}});
document.querySelectorAll('.sc-card img,.gsc-content img,.avap-img').forEach(img=>{
  img.style.cursor='zoom-in';
  img.addEventListener('click',()=>openLightbox(img.src));
});

/* ===== INIT ===== */
initCookieGate();
console.log('%c Kevin Cénécharles — Portfolio BTS SIO SLAM 2026','color:#00c8f0;font-size:13px;font-weight:700;');