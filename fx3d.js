/* ============================================================
   DOOFEN 3D FX  —  pointer tilt for card-like elements.
   Desktop/mouse only; touch devices keep the static CSS depth.
   Respects prefers-reduced-motion.
   ============================================================ */
(function(){
  try{
    if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // tilt only where there's a real pointer (skip phones/tablets)
    if(!(window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches)) return;

    var SEL = '.card,.box,.panel,.pm,.price,.feature,.frame,.stats>div';
    var MAX = 6;        // max tilt degrees
    var LIFT = 6;       // px lift toward pointer

    function wire(el){
      if(el.__fx3d) return; el.__fx3d = 1;
      el.setAttribute('data-tilt','');
      var raf = null, tx = '';
      el.addEventListener('pointermove', function(e){
        var r = el.getBoundingClientRect();
        if(!r.width || !r.height) return;
        var px = (e.clientX - r.left) / r.width  - .5;
        var py = (e.clientY - r.top)  / r.height - .5;
        tx = 'perspective(900px) rotateX(' + (-py*MAX).toFixed(2) + 'deg) rotateY(' +
             (px*MAX).toFixed(2) + 'deg) translateY(' + (-LIFT).toFixed(1) + 'px)';
        if(!raf) raf = requestAnimationFrame(function(){ raf=null; el.style.transform = tx; });
      });
      el.addEventListener('pointerleave', function(){
        if(raf){ cancelAnimationFrame(raf); raf=null; }
        el.style.transform = '';
      });
    }

    function scan(){ Array.prototype.forEach.call(document.querySelectorAll(SEL), wire); }

    if(document.readyState === 'loading')
      document.addEventListener('DOMContentLoaded', scan);
    else scan();

    // re-scan if the page injects cards later (e.g. checkout modal, game cards)
    if(window.MutationObserver){
      var mo = new MutationObserver(function(){
        if(scan._t) return; scan._t = setTimeout(function(){ scan._t=0; scan(); }, 300);
      });
      mo.observe(document.body, {childList:true, subtree:true});
    }
  }catch(e){ /* never break the page over an effect */ }
})();
