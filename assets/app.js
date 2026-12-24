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
