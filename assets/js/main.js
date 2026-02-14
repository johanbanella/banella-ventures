
(function(){
  // Loader hide
  window.addEventListener('load', ()=>{
    const l=document.getElementById('loader'); if(l){ setTimeout(()=> l.classList.add('hidden'), 200); }
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const id = a.getAttribute('href');
      if(id.length>1){ e.preventDefault(); const el=document.querySelector(id); if(el){ el.scrollIntoView({behavior:'smooth'});} }
    });
  });

  // Parallax
  const hero = document.querySelector('.hero-image');
  if(hero){ window.addEventListener('scroll', ()=>{ const y=window.pageYOffset||document.documentElement.scrollTop; hero.style.transform=`translateY(${y*0.22}px)`; }, {passive:true}); }

  // Reveal
  const io = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target);} }); }, {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=> io.observe(el));

  // Mega menu keyboard & hover
  const trigger = document.querySelector('.has-mega');
  const mega = trigger ? trigger.querySelector('.mega') : null;
  if(trigger && mega){
    let hideTimer=null;
    const open=()=>{ mega.style.opacity=1; mega.style.translate='0 0'; mega.style.pointerEvents='auto'; };
    const close=()=>{ mega.style.opacity=0; mega.style.translate='0 -6px'; mega.style.pointerEvents='none'; };
    trigger.addEventListener('mouseenter', ()=>{ if(hideTimer) clearTimeout(hideTimer); open(); });
    trigger.addEventListener('mouseleave', ()=>{ hideTimer=setTimeout(close,120); });
    trigger.addEventListener('keydown', (e)=>{ if(e.key==='Escape'){ close(); trigger.querySelector('a').focus(); }});
  }

  // Mobile menu toggle
  const toggle=document.getElementById('menu-toggle');
  const nav=document.querySelector('.nav');
  if(toggle && nav){ toggle.addEventListener('click', ()=> nav.classList.toggle('open')); }
})();
