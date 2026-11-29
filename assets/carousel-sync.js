(function(){
var done=typeof WeakSet==='function'?new WeakSet():null;
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function play(v){try{var p=v.play();if(p&&p.catch)p.catch(function(){});}catch(e){}}
function setup(strip){
  var root=strip.closest('.kz-ig')||strip.parentNode;
  var vids=[].slice.call(strip.querySelectorAll('video'));
  if(!vids.length)return;
  var dots=[].slice.call(root.querySelectorAll('.kz-dot'));
  var count=root.querySelector('.kz-count');
  var prev=root.querySelector('[data-kz-dir="-1"]');
  var next=root.querySelector('[data-kz-dir="1"]');
  function idx(){return Math.max(0,Math.min(vids.length-1,Math.round(strip.scrollLeft/(strip.clientWidth||1))));}
  function ui(){
    var i=idx();
    dots.forEach(function(d,k){d.className=k===i?'kz-dot on':'kz-dot';});
    if(count)count.textContent=(i+1)+'/'+vids.length;
    if(prev)prev.style.visibility=i===0?'hidden':'visible';
    if(next)next.style.visibility=i===vids.length-1?'hidden':'visible';
  }
  strip.addEventListener('scroll',ui,{passive:true});
  [prev,next].forEach(function(b){if(!b)return;b.addEventListener('click',function(){
    var d=parseInt(b.getAttribute('data-kz-dir'),10)||1;
    strip.scrollTo({left:(idx()+d)*strip.clientWidth,behavior:'smooth'});
  });});
  ui();
  if(reduce||!('IntersectionObserver' in window))return;
  var running=false;
  vids.forEach(function(v){v.muted=true;v.defaultMuted=true;v.setAttribute('playsinline','playsinline');});
  function restart(){vids.forEach(function(v){try{v.currentTime=0}catch(e){}});vids.forEach(play);}
  function startAll(){
    if(running)return;running=true;
    var ready=vids.map(function(v){return new Promise(function(res){
      if(v.readyState>=3){res();return;}
      v.addEventListener('canplay',function(){res();},{once:true});
      try{v.load();}catch(e){}
      setTimeout(res,4000);
    });});
    Promise.all(ready).then(function(){if(running)restart();});
  }
  function stopAll(){running=false;vids.forEach(function(v){try{v.pause()}catch(e){}});}
  vids[vids.length-1].addEventListener('ended',function(){if(running)restart();});
  new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)startAll();else stopAll();});},{threshold:.35}).observe(strip);
}
function scan(){
  var strips=document.querySelectorAll('.kz-cs');
  for(var i=0;i<strips.length;i++){
    var s=strips[i];
    if(done){if(done.has(s))continue;done.add(s);}else{if(s.__kz)continue;s.__kz=1;}
    setup(s);
  }
}
scan();
setInterval(scan,1000);
})();
