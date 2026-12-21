const toggle=document.querySelector('.menu-toggle');const menu=document.querySelector('.mobile-menu');const backdrop=document.querySelector('.menu-backdrop');const close=document.querySelector('.menu-close');
function setMenu(open){menu.classList.toggle('open',open);menu.inert=!open;backdrop.hidden=!open;toggle.setAttribute('aria-expanded',String(open));document.body.style.overflow=open?'hidden':'';if(open)close.focus();else toggle.focus()}
toggle.addEventListener('click',()=>setMenu(true));close.addEventListener('click',()=>setMenu(false));backdrop.addEventListener('click',()=>setMenu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open'))setMenu(false)});
const yearEl=document.getElementById('year');if(yearEl)yearEl.textContent=new Date().getFullYear();

// Stín hlavičky při posunu
const header=document.querySelector('.site-header');
if(header){const onScroll=()=>header.classList.toggle('scrolled',window.scrollY>8);window.addEventListener('scroll',onScroll,{passive:true});onScroll();}

// Jemné zobrazení sekcí při posunu
const revealEls=document.querySelectorAll('.info-card,.dog-card,.memorial-card,.news-card,.contact-panel,.judge-grid,.timeline,.section-head');
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  revealEls.forEach(el=>el.classList.add('reveal'));
  const io=new IntersectionObserver(entries=>{entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target);}})},{threshold:.12});
  revealEls.forEach(el=>io.observe(el));
}

// Prohlížeč fotografií
const galleryImgs=[...document.querySelectorAll('.gallery-photo,.memorial-card img')];
if(galleryImgs.length){
  const lb=document.createElement('div');lb.className='lightbox';lb.hidden=true;lb.setAttribute('role','dialog');lb.setAttribute('aria-label','Prohlížeč fotografií');
  lb.innerHTML='<button class="lightbox-close" aria-label="Zavřít">×</button><button class="lightbox-prev" aria-label="Předchozí fotografie">‹</button><img alt=""><button class="lightbox-next" aria-label="Další fotografie">›</button><span class="lightbox-counter"></span>';
  document.body.appendChild(lb);
  const lbImg=lb.querySelector('img'), counter=lb.querySelector('.lightbox-counter');
  let idx=0, lastFocus=null;
  function show(i){idx=(i+galleryImgs.length)%galleryImgs.length;lbImg.src=galleryImgs[idx].src;lbImg.alt=galleryImgs[idx].alt||'';counter.textContent=(idx+1)+' / '+galleryImgs.length;}
  function openLb(i){lastFocus=document.activeElement;show(i);lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lightbox-close').focus();}
  function closeLb(){lb.hidden=true;document.body.style.overflow='';if(lastFocus)lastFocus.focus();}
  galleryImgs.forEach((img,i)=>{img.style.cursor='zoom-in';img.addEventListener('click',()=>openLb(i));});
  lb.querySelector('.lightbox-close').addEventListener('click',closeLb);
  lb.querySelector('.lightbox-prev').addEventListener('click',()=>show(idx-1));
  lb.querySelector('.lightbox-next').addEventListener('click',()=>show(idx+1));
  lb.addEventListener('click',e=>{if(e.target===lb)closeLb();});
  document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1);});
}

// Aktivní položka menu podle viditelné sekce (jednostránkový web)
const navLinks=[...document.querySelectorAll('.desktop-nav a, .mobile-menu a')];
const sections=[...document.querySelectorAll('main section[id]')];
if(sections.length && 'IntersectionObserver' in window){
  const spy=new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        navLinks.forEach(a=>a.classList.toggle('active', a.getAttribute('href')==='#'+en.target.id || a.getAttribute('href')==='/#'+en.target.id));
      }
    });
  },{rootMargin:'-40% 0px -55% 0px'});
  sections.forEach(sec=>spy.observe(sec));
}
navLinks.forEach(a=>a.addEventListener('click',()=>{ if(menu.classList.contains('open')) setMenu(false); }));
