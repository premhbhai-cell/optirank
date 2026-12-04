/* OptiRank – scroll animations (path line + reveal-on-scroll) */
(function(){
  var d=document,root=d.documentElement; root.classList.add('or-js');
  function ready(f){d.readyState!=='loading'?f():d.addEventListener('DOMContentLoaded',f)}
  ready(function(){
    /* reveal on scroll */
    var sel='.serv-style1 .item,.serv-style1 .sec-head,.or-feat-card,.or-step,.or-chip,.or-faq details';
    var els=[].slice.call(d.querySelectorAll(sel));
    els.forEach(function(e,i){e.style.transitionDelay=((i%4)*70)+'ms'});
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('or-in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -8% 0px'});
      els.forEach(function(e){io.observe(e)});
    }else els.forEach(function(e){e.classList.add('or-in')});
    /* Your Path To Launch: line fills as you scroll */
    var list=d.querySelector('.or-path-list'); if(!list)return;
    var cards=[].slice.call(list.querySelectorAll('.or-path-card')),tick=false;
    function upd(){
      tick=false;var r=list.getBoundingClientRect(),vh=window.innerHeight,mark=vh*.6;
      var p=Math.max(0,Math.min(1,(mark-r.top-10)/(r.height-20)));
      list.style.setProperty('--p',p.toFixed(4));
      cards.forEach(function(c){var dot=c.querySelector('.or-path-dot').getBoundingClientRect();c.classList.toggle('on',dot.top<mark)});
    }
    function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
    window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',req);upd();
  });
})();
