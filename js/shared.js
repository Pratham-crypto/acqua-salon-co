
(function(){
'use strict';
document.documentElement.classList.add('js');

/* ─ Location Logic ─ */
const modal=document.getElementById('locModal'),bar=document.getElementById('locBar');
const barBtns=bar.querySelectorAll('.loc-bar__btn');
const KEY='acqua-location';
function applyLoc(loc){
  document.body.classList.add('loc-active'); bar.classList.add('visible');
  barBtns.forEach(b=>b.classList.toggle('active',b.dataset.loc===loc));
  document.querySelectorAll('[data-location]').forEach(el=>{
    const s=el.dataset.location===loc; el.style.display=s?'':'none';
    el.style.maxWidth=s?'700px':''; el.style.margin=s?'0 auto':'';
  });
  const t=document.getElementById('locSectionTitle'),s=document.getElementById('locSectionSub');
  const n={wyndham:'Acqua Wyndham',quebec:'Acqua Quebec'};
  const a={wyndham:'Wyndham Street, Guelph',quebec:'Quebec Street, Guelph'};
  if(t)t.textContent=n[loc]||'Our Location'; if(s)s.textContent=a[loc]||'';
  localStorage.setItem(KEY,loc);
}
function showBoth(){
  document.body.classList.add('loc-active'); bar.classList.add('visible');
  barBtns.forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('[data-location]').forEach(el=>{el.style.display='';el.style.maxWidth='';el.style.margin='';});
  const t=document.getElementById('locSectionTitle'),s=document.getElementById('locSectionSub');
  if(t)t.textContent='Two Guelph Locations'; if(s)s.textContent='Both salons are conveniently located in downtown Guelph.';
}
modal.querySelectorAll('.loc-option[data-pick]').forEach(c=>c.addEventListener('click',()=>{modal.classList.add('hidden');applyLoc(c.dataset.pick);}));
const vb=document.getElementById('locViewBoth');
if(vb)vb.addEventListener('click',()=>{modal.classList.add('hidden');showBoth();localStorage.setItem(KEY,'both');});
barBtns.forEach(b=>b.addEventListener('click',()=>applyLoc(b.dataset.loc)));
const cb=document.getElementById('locChange');
if(cb)cb.addEventListener('click',()=>{localStorage.removeItem(KEY);bar.classList.remove('visible');document.body.classList.remove('loc-active');modal.classList.remove('hidden');document.querySelectorAll('[data-location]').forEach(el=>{el.style.display='';el.style.maxWidth='';el.style.margin='';});barBtns.forEach(b=>b.classList.remove('active'));});
const sv=localStorage.getItem(KEY);
if(sv&&sv!=='both'){modal.classList.add('hidden');applyLoc(sv);}
else if(sv==='both'){modal.classList.add('hidden');showBoth();}

/* ─ Review Carousel ─ */
(function(){
  const slides=document.querySelectorAll('.rp-slide'),dots=document.querySelectorAll('.rp-dot');
  const pp=document.getElementById('rpPrev'),np=document.getElementById('rpNext');
  if(!slides.length)return;
  let c=0,t;
  function go(i){slides[c].classList.remove('active');dots[c].classList.remove('active');c=(i+slides.length)%slides.length;slides[c].classList.add('active');dots[c].classList.add('active');}
  function st(){t=setInterval(()=>go(c+1),5500);}
  function sp(){clearInterval(t);}
  pp.addEventListener('click',()=>{sp();go(c-1);st();});
  np.addEventListener('click',()=>{sp();go(c+1);st();});
  dots.forEach(d=>d.addEventListener('click',()=>{sp();go(+d.dataset.idx);st();}));
  const car=document.querySelector('.rp-carousel');
  if(car){car.addEventListener('mouseenter',sp);car.addEventListener('mouseleave',st);}
  const sw=document.querySelector('.rp-slides');
  if(sw){let tx=0;sw.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;},{passive:true});sw.addEventListener('touchend',e=>{const d=tx-e.changedTouches[0].clientX;if(Math.abs(d)>40){sp();go(c+(d>0?1:-1));st();}},{passive:true});}
  st();
})();

/* ─ Instagram Lightbox ─ */
const lb=document.getElementById('igLightbox'),lf=document.getElementById('igFrame');
const lc=document.getElementById('igClose'),lbd=document.getElementById('igBackdrop');
function openLb(src){lf.src=src;lb.classList.add('open');document.body.style.overflow='hidden';}
function closeLb(){lb.classList.remove('open');setTimeout(()=>{lf.src='';},300);document.body.style.overflow='';}
document.querySelectorAll('.ig-slide').forEach(slide=>{
  slide.addEventListener('click',()=>{
    const url=slide.dataset.embed;
    if(url) openLb(url);
    else window.open('https://www.instagram.com/acquasalon.co/','_blank');
  });
});
if(lc)lc.addEventListener('click',closeLb);
if(lbd)lbd.addEventListener('click',closeLb);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLb();});

/* ─ Instagram Carousel ─ */
(function(){
  const track=document.getElementById('igTrack');
  const dots=document.querySelectorAll('[data-ig]');
  const pp=document.getElementById('igPrev'),np=document.getElementById('igNext');
  if(!track)return;
  const slides=track.querySelectorAll('.ig-slide');
  const pv=window.innerWidth>=900?3:window.innerWidth>=600?2:1;
  const pages=Math.ceil(slides.length/pv);
  let c=0,ai;
  function go(i){
    c=(i+pages)%pages;
    const w=track.parentElement.offsetWidth;
    track.style.transform=`translateX(-${c*w}px)`;
    dots.forEach(d=>d.classList.toggle('active',+d.dataset.ig===c));
  }
  if(pp)pp.addEventListener('click',()=>{clearInterval(ai);go(c-1);ai=setInterval(()=>go(c+1),5000);});
  if(np)np.addEventListener('click',()=>{clearInterval(ai);go(c+1);ai=setInterval(()=>go(c+1),5000);});
  dots.forEach(d=>d.addEventListener('click',()=>{clearInterval(ai);go(+d.dataset.ig);ai=setInterval(()=>go(c+1),5000);}));
  let tx=0;
  track.parentElement.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;},{passive:true});
  track.parentElement.addEventListener('touchend',e=>{const d=tx-e.changedTouches[0].clientX;if(Math.abs(d)>40){clearInterval(ai);go(c+(d>0?1:-1));ai=setInterval(()=>go(c+1),5000);}},{passive:true});
  track.parentElement.addEventListener('mouseenter',()=>clearInterval(ai));
  track.parentElement.addEventListener('mouseleave',()=>{ai=setInterval(()=>go(c+1),5000);});
  ai=setInterval(()=>go(c+1),5000);
})();

/* ─ Stats counter ─ */
(function(){
  const obs=new IntersectionObserver(e=>{e.forEach(v=>{if(v.isIntersecting){const el=v.target,n=+el.dataset.cnt;if(!n)return;let s=0;const f=ts=>{if(!s)s=ts;const p=Math.min((ts-s)/1200,1),q=1-Math.pow(1-p,3);el.textContent=Math.round(q*n)+'+';if(p<1)requestAnimationFrame(f);};requestAnimationFrame(f);obs.unobserve(el);}});},{threshold:.5});
  document.querySelectorAll('[data-cnt]').forEach(el=>obs.observe(el));
})();

/* ─ Filmstrip ─ */
(function(){
  const s=document.getElementById('filmstrip');if(!s)return;
  let dn=false,sx,sc;
  s.addEventListener('mousedown',e=>{dn=true;sx=e.pageX;sc=s.scrollLeft;s.style.animationPlayState='paused';s.style.cursor='grabbing';});
  window.addEventListener('mouseup',()=>{dn=false;s.style.cursor='grab';});
  window.addEventListener('mousemove',e=>{if(!dn)return;s.scrollLeft=sc-(e.pageX-sx);});
})();

/* ─ Fade-up observer ─ */
(function(){
  const obs=new IntersectionObserver((es)=>{es.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('visible'),i*80);obs.unobserve(e.target);}});},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.fade-up').forEach(el=>obs.observe(el));
})();

})();
