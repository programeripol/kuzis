(function(){
  /* hamburger izbornik */
  var hb=document.getElementById('hamb'),mn=document.getElementById('meni');
  if(hb&&mn){
    var otv=function(o){
      mn.hidden=false;
      requestAnimationFrame(function(){mn.classList.toggle('otvoren',o)});
      hb.setAttribute('aria-expanded',o);
      document.documentElement.classList.toggle('meni-otv',o);
      if(!o)setTimeout(function(){if(!mn.classList.contains('otvoren'))mn.hidden=true},300);
    };
    hb.addEventListener('click',function(){otv(!mn.classList.contains('otvoren'))});
    mn.addEventListener('click',function(e){if(e.target.closest('a'))otv(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('otvoren'))otv(false)});
  }

  /* strelica gore: vidljiva tek kad se pokaže podnožje */
  var nv=document.getElementById('na-vrh'),ft=document.querySelector('.podnozje');
  if(nv&&ft&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){nv.classList.toggle('vidi',es[0].isIntersecting)}).observe(ft);
    nv.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
  }

  /* flip fotka: klik na fotku okrene, klik bilo gdje osim na link vraća */
  var fl=document.getElementById('pn-okret');
  if(fl){
    fl.querySelector('.pn-lice').addEventListener('click',function(){fl.classList.add('okrenuto')});
    fl.querySelector('.pn-nalicje').addEventListener('click',function(e){if(!e.target.closest('a'))fl.classList.remove('okrenuto')});

    /* lagano ljuljanje prema brzini skrola */
    var last=window.scrollY,sr=0,sy=0,vid=false;
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vid=es[0].isIntersecting}).observe(fl);
    (function petlja(){
      var d=window.scrollY-last;last=window.scrollY;
      if(vid){sr+=(Math.max(-4,Math.min(4,d*.25))-sr)*.15;sy+=(Math.max(-10,Math.min(10,-d*.4))-sy)*.15;
        fl.style.setProperty('--sr',sr.toFixed(2)+'deg');fl.style.setProperty('--sy',sy.toFixed(1)+'px')}
      requestAnimationFrame(petlja);
    })();
  }

  /* putujuća ikona uz vremensku crtu */
  var ol=document.querySelector('ol.put');
  if(ol){
    var img=document.createElement('img');img.className='put-teg';img.alt='';img.src=ol.dataset.ikona||'img/ikona-mala.webp';ol.appendChild(img);
    var poz=function(){
      var r=ol.getBoundingClientRect(),vh=window.innerHeight;
      var p=Math.max(0,Math.min(1,(vh*.5-r.top)/r.height));
      var h=p*(r.height-36);ol.style.setProperty('--h',h+36+'px');img.style.setProperty('--y',h+'px');
    };
    window.addEventListener('scroll',poz,{passive:true});window.addEventListener('resize',poz);poz();
  }
})();

/* LJUBAV: gumb za zatvaranje izbornika i mirni prikaz */
(function(){
  var z=document.getElementById('meni-zatvori'),hb=document.getElementById('hamb');
  if(z&&hb)z.addEventListener('click',function(){hb.click();hb.focus()});
  var p=document.getElementById('mirno'),h=document.documentElement;
  var spremi=function(v){try{localStorage.setItem('ljubav-mirno',v?'1':'0')}catch(e){}};
  var postavi=function(v){h.classList.toggle('mirno',v);if(p)p.setAttribute('aria-checked',v?'true':'false')};
  try{postavi(localStorage.getItem('ljubav-mirno')==='1')}catch(e){}
  if(p)p.addEventListener('click',function(){var v=!h.classList.contains('mirno');postavi(v);spremi(v)});
})();

/* Puzzlica: plutajući chat za roditelje */
(function(){
  var g=document.getElementById('puz-gumb'),p=document.getElementById('puz-panel');if(!g||!p)return;
  var x=p.querySelector('.puz-x'),lista=document.getElementById('chat-poruke'),forma=document.getElementById('chat-unos'),
      polje=document.getElementById('chat-tekst'),prij=document.getElementById('chat-prijedlozi'),povijest=[];
  function otvori(o){p.hidden=!o;g.setAttribute('aria-expanded',String(o));g.classList.toggle('otvoren',o);document.documentElement.classList.toggle('puz-otv',o);(o?polje:g).focus()}
  g.addEventListener('click',function(){otvori(p.hidden)});
  x.addEventListener('click',function(){otvori(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden)otvori(false)});
  function dodaj(t,tko){var d=document.createElement('div');d.className='por '+tko;d.textContent=t;lista.appendChild(d);lista.scrollTop=lista.scrollHeight;return d}
  async function posalji(t){
    t=t.trim();if(!t)return;prij.hidden=true;dodaj(t,'ja');povijest.push({role:'user',content:t});polje.value='';
    var c=dodaj('Puzzlica piše...','ai ceka'),b=forma.querySelector('button');b.disabled=true;
    try{
      var url=p.dataset.url;
      if(!url)throw new Error('Puzzlica još nije spojena. Dok se ne spoji, piši udruzi na u.ljubav@gmail.com.');
      var r=await fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:povijest})});
      var j=await r.json();if(!r.ok)throw new Error(j.error||'Puzzlica trenutno ne radi.');
      c.textContent=j.reply;c.classList.remove('ceka');povijest.push({role:'assistant',content:j.reply});
    }catch(e){c.textContent=e.message;c.classList.remove('ceka');c.classList.add('greska');povijest.pop()}
    b.disabled=false;polje.focus();
  }
  forma.addEventListener('submit',function(e){e.preventDefault();posalji(polje.value)});
  polje.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();posalji(polje.value)}});
  prij.addEventListener('click',function(e){if(e.target.tagName==='BUTTON')posalji(e.target.textContent)});
})();
