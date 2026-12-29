(function(){
  // glass nav deepens gently on scroll
  var nav=document.querySelector('.topnav');
  function onScroll(){ if(nav) nav.classList.toggle('scrolled', window.scrollY>10); }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // soft staggered reveal, once, with fail-safe so nothing can stay hidden
  var els=document.querySelectorAll('.io');
  function show(el){ el.classList.add('in'); }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      var visible=entries.filter(function(e){ return e.isIntersecting; });
      visible.forEach(function(e,i){
        e.target.style.transitionDelay=Math.min(i*70,280)+'ms';
        show(e.target); io.unobserve(e.target);
      });
    },{threshold:.08, rootMargin:'0px 0px 60px 0px'});
    els.forEach(function(el){ io.observe(el); });
  } else {
    els.forEach(show);
  }
  setTimeout(function(){ els.forEach(show); }, 6000);
})();

// page mascot: eyes follow the pointer, blinks, talks on tap
(function(){
  var lines=[
    "Hi, I am S. Swagat's tiny sidekick.",
    "Curiosity built the engineer.",
    "Conviction is building the rest.",
    "Tap About me to explore more.",
    "Projects live on GitHub.",
    "Myntra, July 2027. Big year."
  ];
  var wrap=document.createElement('div');
  wrap.className='mascot';
  wrap.innerHTML=
    '<div class="mascot-bubble" role="status" aria-live="polite"></div>'+
    '<button class="mascot-body" type="button" aria-label="Chat with the page mascot">'+
      '<span class="mascot-eye left"><span class="mascot-pupil"></span></span>'+
      '<span class="mascot-eye right"><span class="mascot-pupil"></span></span>'+
      '<span class="mascot-smile"></span>'+
      '<span class="mascot-dot"></span>'+
    '</button>'+
    '<button class="mascot-close" type="button" aria-label="Hide mascot">&times;</button>';
  document.body.appendChild(wrap);
  var bubble=wrap.querySelector('.mascot-bubble');
  var body=wrap.querySelector('.mascot-body');
  var pupils=wrap.querySelectorAll('.mascot-pupil');
  var idx=0, timer=null;
  function say(text){
    bubble.textContent=text;
    bubble.classList.add('show');
    clearTimeout(timer);
    timer=setTimeout(function(){ bubble.classList.remove('show'); }, 3400);
  }
  setTimeout(function(){ say(lines[0]); }, 1200);
  body.addEventListener('click',function(){
    idx=(idx+1)%lines.length;
    say(lines[idx]);
    body.classList.remove('hop'); void body.offsetWidth; body.classList.add('hop');
  });
  wrap.querySelector('.mascot-close').addEventListener('click',function(){
    wrap.classList.add('hidden');
  });
  function look(x,y){
    var r=body.getBoundingClientRect();
    var cx=r.left+r.width/2, cy=r.top+r.height/2;
    var dx=Math.max(-3,Math.min(3,(x-cx)/60));
    var dy=Math.max(-2.5,Math.min(2.5,(y-cy)/60));
    pupils.forEach(function(p){ p.style.transform='translate('+dx+'px,'+dy+'px)'; });
  }
  window.addEventListener('pointermove',function(e){ look(e.clientX,e.clientY); },{passive:true});
  window.addEventListener('touchmove',function(e){
    if(e.touches[0]) look(e.touches[0].clientX,e.touches[0].clientY);
  },{passive:true});
  setInterval(function(){
    body.classList.add('blink');
    setTimeout(function(){ body.classList.remove('blink'); },160);
  }, 4200);
})();

// custom cursor: dot with trailing ring, desktop pointers only
(function(){
  if(!window.matchMedia('(pointer:fine)').matches) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var dot=document.createElement('div'); dot.className='cursor-dot';
  var ring=document.createElement('div'); ring.className='cursor-ring';
  document.body.appendChild(dot); document.body.appendChild(ring);
  document.documentElement.classList.add('has-custom-cursor');
  var x=innerWidth/2,y=innerHeight/2,rx=x,ry=y;
  window.addEventListener('pointermove',function(e){
    x=e.clientX; y=e.clientY;
    dot.style.transform='translate('+(x-4)+'px,'+(y-4)+'px)';
    document.body.classList.add('cursor-on');
  },{passive:true});
  (function loop(){
    rx+=(x-rx)*.16; ry+=(y-ry)*.16;
    ring.style.transform='translate('+(rx-ring.offsetWidth/2)+'px,'+(ry-ring.offsetHeight/2)+'px)';
    requestAnimationFrame(loop);
  })();
  document.addEventListener('pointerover',function(e){
    var t=e.target.closest('a,button,.frow,.skill,.award,.role');
    ring.classList.toggle('cursor-hover',!!t);
    dot.classList.toggle('cursor-hover',!!t);
  });
  document.addEventListener('pointerdown',function(){ ring.classList.add('cursor-down'); });
  document.addEventListener('pointerup',function(){ ring.classList.remove('cursor-down'); });
  document.addEventListener('mouseleave',function(){ document.body.classList.remove('cursor-on'); });
})();

// day / night toggle: sun turns into moon, whole mood shifts
(function(){
  var saved=null;
  try{ saved=localStorage.getItem('swagat-theme'); }catch(e){}
  if(saved==='dark') document.documentElement.setAttribute('data-theme','dark');
  var nav=document.querySelector('.topnav .wrap')||document.querySelector('.topnav');
  if(!nav) return;
  var btn=document.createElement('button');
  btn.type='button';
  btn.className='theme-toggle';
  btn.setAttribute('aria-label','Toggle day and night theme');
  btn.innerHTML='<span class="tt-track"><span class="tt-stars"></span><span class="tt-orb"><span class="tt-crater c1"></span><span class="tt-crater c2"></span></span></span>';
  var cta=nav.querySelector('.nav-cta');
  if(cta) nav.insertBefore(btn,cta); else nav.appendChild(btn);
  function sync(){
    var dark=document.documentElement.getAttribute('data-theme')==='dark';
    btn.classList.toggle('is-dark',dark);
    btn.setAttribute('aria-pressed',dark?'true':'false');
  }
  sync();
  btn.addEventListener('click',function(){
    var dark=document.documentElement.getAttribute('data-theme')!=='dark';
    if(dark) document.documentElement.setAttribute('data-theme','dark');
    else document.documentElement.removeAttribute('data-theme');
    try{ localStorage.setItem('swagat-theme',dark?'dark':'light'); }catch(e){}
    sync();
  });
})();
