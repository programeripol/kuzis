(function(){
var done=typeof WeakSet==='function'?new WeakSet():null;
function play(v){try{var p=v.play();if(p&&p.catch)p.catch(function(){});}catch(e){}}
function setup(strip){
  var vids=[].slice.call(strip.querySelectorAll('video'));
  if(!vids.length)return;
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
if(!('IntersectionObserver' in window))return;
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
scan();
setInterval(scan,1000);
})();
