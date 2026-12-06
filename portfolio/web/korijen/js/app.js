var B_=document.documentElement.lang==='en'?'../':'';
var EN_=document.documentElement.lang==='en';function T_(h,e){return EN_?e:h}
(function(){
  /* hero galerija */
  var sl=document.getElementById('slajder');
  if(sl){
    var seg=document.getElementById('segmenti'),n=sl.children.length,tr=0;
    var tipke=seg?seg.querySelectorAll('button'):[];
    var prvi=sl.children[0],zadnji=sl.children[n-1];
    var c1=zadnji.cloneNode(true),c2=prvi.cloneNode(true);
    [c1,c2].forEach(function(c){c.setAttribute('aria-hidden','true');[].forEach.call(c.querySelectorAll('img'),function(im){im.removeAttribute('fetchpriority');im.setAttribute('alt','');im.setAttribute('loading','eager')})});
    sl.insertBefore(c1,prvi);sl.appendChild(c2);
    function poz(){return Math.round(sl.scrollLeft/sl.clientWidth)}
    function skoci(p){var st=sl.style.scrollSnapType;sl.style.scrollSnapType='none';sl.style.scrollBehavior='auto';sl.scrollLeft=p*sl.clientWidth;sl.style.scrollSnapType=st}
    function ide(i){sl.scrollTo({left:(i+1)*sl.clientWidth,behavior:'smooth'})}
    function oznaci(){
      var p=poz();tr=((p-1)%n+n)%n;
      [].forEach.call(tipke,function(b,i){b.setAttribute('aria-current',i===tr?'true':'false')});
    }
    function umiri(){
      var p=poz();
      if(p===0)skoci(n);else if(p===n+1)skoci(1);
      oznaci();
    }
    [].forEach.call(tipke,function(b,i){b.addEventListener('click',function(){ide(i)})});
    var raf=0;
    sl.addEventListener('scroll',function(){
      if(!raf)raf=window.requestAnimationFrame(function(){raf=0;oznaci()});
      window.clearTimeout(sl._t);sl._t=window.setTimeout(umiri,90);
    },{passive:true});
    var p0=document.getElementById('sPrije'),q0=document.getElementById('sPoslije');
    if(p0)p0.onclick=function(){ide(tr-1)}; if(q0)q0.onclick=function(){ide(tr+1)};
    sl.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')ide(tr-1);if(e.key==='ArrowRight')ide(tr+1)});
    window.addEventListener('resize',function(){skoci(tr+1)});
    skoci(1);oznaci();
  }

  /* gumb na vrh: pojavi se kad se footer pokaže */
  var nv=document.getElementById('na-vrh'),ft0=document.querySelector('.podnozje');
  if(nv&&ft0&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){
      var vid=es[0].isIntersecting;
      if(vid){nv.hidden=false;requestAnimationFrame(function(){nv.classList.add('vidi')})}
      else{nv.classList.remove('vidi');setTimeout(function(){if(!nv.classList.contains('vidi'))nv.hidden=true},250)}
    }).observe(ft0);
    nv.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
  }

  /* hamburger izbornik */
  var hb=document.getElementById('hamb'),mn=document.getElementById('meni');
  if(hb&&mn){
    var otv=function(o){
      mn.hidden=false;
      requestAnimationFrame(function(){mn.classList.toggle('otvoren',o)});
      hb.setAttribute('aria-expanded',o);hb.setAttribute('aria-label',o?'Zatvori izbornik':'Otvori izbornik');
      document.documentElement.classList.toggle('meni-otv',o);
      if(o){var f=mn.querySelector('.meni-linkovi a');f&&f.focus()}else{setTimeout(function(){if(!mn.classList.contains('otvoren'))mn.hidden=true},300);hb.focus()}
    };
    hb.addEventListener('click',function(){otv(!mn.classList.contains('otvoren'))});
    mn.addEventListener('click',function(e){if(e.target.closest('[data-zatvori]')||e.target.closest('.meni-linkovi a'))otv(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('otvoren'))otv(false)});
  }

  /* trgovine */
  var grad=document.getElementById('grad'),tz=document.getElementById('trazi-gumb'),ft=document.getElementById('forma-trazi');
  if(grad&&tz&&ft){
    var url=function(){tz.href='https://www.google.com/maps/search/'+encodeURIComponent('Spar '+grad.value.trim())};
    grad.addEventListener('input',url);
    ft.addEventListener('submit',function(e){e.preventDefault();url();window.open(tz.href,'_blank')});
  }

  var lok=document.getElementById('lokacija'),lj=document.getElementById('lok-javi');
  if(lok){lok.addEventListener('click',function(){
    if(!navigator.geolocation){lj.textContent=T_('Preglednik ne daje lokaciju. Upiši grad pa pritisni Traži.','Your browser does not share your location. Type a city and press Search.');return}
    lj.textContent=T_('Tražim tvoju lokaciju…','Looking for your location…');
    navigator.geolocation.getCurrentPosition(function(p){
      lj.textContent='';
      window.open('https://www.google.com/maps/search/Spar/@'+p.coords.latitude.toFixed(5)+','+p.coords.longitude.toFixed(5)+',14z','_blank');
    },function(){lj.textContent=T_('Nismo dobili lokaciju. Upiši grad pa pritisni Traži.','We could not get your location. Type a city and press Search.')},{timeout:8000})})}

  /* kontakt */
  var forma=document.getElementById('forma'),adr='korijenzdravlja@gmail.com';
  var kop=document.getElementById('kopiraj');
  if(kop){var kopI=kop.innerHTML,kopOk='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  kop.onclick=function(){
    var b=this,done=function(){b.innerHTML=kopOk;b.setAttribute('aria-label','Kopirano');setTimeout(function(){b.innerHTML=kopI;b.setAttribute('aria-label','Kopiraj adresu')},1800)};
    try{navigator.clipboard.writeText(adr).then(done,function(){window.prompt('Kopiraj adresu:',adr)})}catch(e){window.prompt('Kopiraj adresu:',adr)}
  }}
  if(forma)forma.addEventListener('submit',function(e){
    e.preventDefault();
    var javi=document.getElementById('javi');
    var ime=document.getElementById('ime').value.trim(),mail=document.getElementById('mail').value.trim(),por=document.getElementById('poruka').value.trim();
    if(!por){javi.textContent=T_('Napiši poruku pa pritisni Pošalji.','Write a message, then press Send.');return}
    var tijelo=por+'\n\n'+(ime?ime:'')+(mail?'\n'+mail:'');
    var a=document.createElement('a');
    a.href='mailto:'+adr+'?subject='+encodeURIComponent('Poruka s weba Korijen')+'&body='+encodeURIComponent(tijelo);
    document.body.appendChild(a);a.click();a.remove();
    javi.textContent='';
  });
})();

/* ===== webshop: košarica (localStorage), min 3 teglice ===== */
(function(){
  var KEY='korijen-kosarica';
  function num(s){return parseFloat(String(s).replace(',','.'))}
  function eur(n){return EN_?'€'+n.toFixed(2):n.toFixed(2).replace('.',',')+' €'}
  function dohvati(){try{var q=parseInt(localStorage.getItem(KEY),10);return q>0?q:0}catch(e){return 0}}
  function spremi(q){try{localStorage.setItem(KEY,String(q))}catch(e){}osvjezi()}
  function osvjezi(){var q=dohvati();[].forEach.call(document.querySelectorAll('.kos-br'),function(b){b.textContent=q;b.hidden=!q})}
  osvjezi();

  /* stranica proizvoda */
  var pr=document.querySelector('.sh-proizvod');
  if(pr){
    var cij=num(pr.dataset.cijena),min=+pr.dataset.min,k=min,out=document.getElementById('sh-kol');
    function crtaj(){out.textContent=k;pr.querySelector('[data-kol="-1"]').disabled=k<=min;document.getElementById('sh-n').textContent=k+(EN_?(k===1?' jar':' jars'):(k===1?' teglicu':(k<5?' teglice':' teglica')));document.getElementById('sh-zbroj').textContent=eur(k*cij)}
    crtaj();
    [].forEach.call(pr.querySelectorAll('[data-kol]'),function(b){b.onclick=function(){k=Math.max(min,Math.min(99,k+(+b.dataset.kol)));crtaj()}});
    [].forEach.call(pr.querySelectorAll('.sh-mini button'),function(b){b.onclick=function(){document.getElementById('sh-slika').src=b.dataset.src;[].forEach.call(pr.querySelectorAll('.sh-mini button'),function(x){x.classList.toggle('ak',x===b)})}});
    document.getElementById('sh-dodaj').onclick=function(){
      var ukupno=Math.max(min,dohvati()+k);spremi(ukupno);
      var d=document.getElementById('sh-dodano');d.hidden=false;
      if(ukupno<min)d.innerHTML=EN_?('Added. You have '+ukupno+' in your cart, you need at least '+min+' to ship. <a href="kosarica.html">Cart</a>'):('Dodano. U košarici imaš '+ukupno+', za slanje trebaš najmanje '+min+'. <a href="kosarica.html">Košarica</a>');
      else d.innerHTML=EN_?'Added. <a href="kosarica.html">Go to cart</a>':'Dodano. <a href="kosarica.html">Idi u košaricu</a>';
    };
  }

  /* košarica */
  var ks=document.getElementById('ko-sadrzaj');
  if(ks){
    var cij2=num(ks.dataset.cijena),dos=num(ks.dataset.dostava),bes=num(ks.dataset.bespl),mn=+ks.dataset.min;
    var form=document.getElementById('narudzba'),gr=document.getElementById('ko-greska');
    function ukupnoZa(q){var pro=q*cij2,d=pro>=bes?0:dos,pz=pl()==='Pouzeće'?1.5:0;return{pro:pro,d:d,pz:pz,uk:pro+d+pz}}
    function pl(){var r=form.querySelector('input[name=pl]:checked');return r?r.value:''}
    function crtaj2(){
      var q=dohvati();if(q>0&&q<mn){q=mn;spremi(q)}
      document.getElementById('ko-prazno').hidden=q>0;ks.hidden=q===0;
      if(!q)return;
      var t=ukupnoZa(q);
      document.getElementById('ko-kol').textContent=q;ks.querySelector('[data-kol="-1"]').disabled=q<=mn;
      document.getElementById('ko-iznos').textContent=eur(q*cij2);
      document.getElementById('s-proizvodi').textContent=eur(t.pro);
      document.getElementById('s-dostava').textContent=t.d?eur(t.d):'Besplatno';
      document.getElementById('s-nap-red').hidden=!t.pz;
      document.getElementById('s-ukupno').textContent=eur(t.uk);
      var fali=Math.max(0,mn-q),up=document.getElementById('ko-upozori');
      up.hidden=!fali;document.getElementById('ko-fali').textContent=fali+(EN_?(fali===1?' jar':' jars'):(fali===1?' teglicu':' teglice'));
      var b=document.getElementById('ko-posalji');b.disabled=fali>0;
      var bs=document.getElementById('ko-bespl');
      bs.textContent=t.pro>=bes?T_('Imaš besplatnu dostavu.','You get free delivery.'):T_('Do besplatne dostave fali još '+eur(bes-t.pro)+'.','You are '+eur(bes-t.pro)+' away from free delivery.');
    }
    var pd=document.getElementById('ko-predlozi');if(pd)pd.onclick=function(){spremi(mn);crtaj2()};
    [].forEach.call(ks.querySelectorAll('[data-kol]'),function(b){b.onclick=function(){var q=dohvati()+(+b.dataset.kol);if(q<mn)q=mn;spremi(Math.min(q,99));crtaj2()}});
    document.getElementById('ko-ukloni').onclick=function(){spremi(0);crtaj2()};
    [].forEach.call(form.querySelectorAll('input[name=pl]'),function(r){r.onchange=crtaj2});
    form.addEventListener('submit',function(e){
      e.preventDefault();gr.hidden=true;
      var q=dohvati();if(q<mn)return;
      var prazno=[].filter.call(form.querySelectorAll('[required]'),function(f){return f.type==='checkbox'?!f.checked:!f.value.trim()});
      [].forEach.call(form.querySelectorAll('[required]'),function(f){f.removeAttribute('aria-invalid')});
      if(prazno.length){prazno.forEach(function(f){f.setAttribute('aria-invalid','true')});if(window.koOtvoriZa)koOtvoriZa(prazno[0]);gr.hidden=false;gr.textContent=prazno.some(function(f){return f.type==='checkbox'})&&prazno.length===1?T_('Potvrdi da prihvaćaš uvjete kupnje.','Please accept the terms of purchase.'):T_('Ispuni označena polja.','Please fill in the highlighted fields.');prazno[0].focus();return}
      var m=form.mail;if(!/^\S+@\S+\.\S+$/.test(m.value)){m.setAttribute('aria-invalid','true');if(window.koOtvoriZa)koOtvoriZa(m);gr.hidden=false;gr.textContent=T_('Provjeri e-adresu.','Please check your email address.');m.focus();return}
      var t=ukupnoZa(q),v=function(n){return form[n].value.trim()};
      var tij=['NARUDŽBA, Korijen webshop','','Proizvod: Korijen, teglica 340 g','Količina: '+q,'Proizvodi: '+eur(t.pro),'Dostava: '+(t.d?eur(t.d):'besplatno')]
        .concat(t.pz?['Naknada za pouzeće: '+eur(t.pz)]:[]).concat(['UKUPNO: '+eur(t.uk),'Plaćanje: '+pl(),'','Kupac: '+v('ime')+' '+v('prezime'),'Adresa: '+v('adresa')+', '+v('pb')+' '+v('grad'),'E-adresa: '+v('mail'),'Mobitel: '+v('tel'),'Napomena: '+(v('napomena')||'-'),'','Prihvaćeni uvjeti kupnje i politika privatnosti: da']).join('\n');
      location.href='mailto:korijenzdravlja@gmail.com?subject='+encodeURIComponent('Narudžba Korijen ('+q+' kom)')+'&body='+encodeURIComponent(tij);
      ks.hidden=true;document.getElementById('ko-gotovo').hidden=false;spremi(0);window.scrollTo({top:0});
    });
    /* narudžba po koracima */
    var koraci=[].slice.call(form.querySelectorAll('.ko-korak')),dosao=1;
    function otvoriK(n){koraci.forEach(function(k,i){var o=i===n-1;k.classList.toggle('otvoren',o);k.classList.toggle('gotov',i<dosao-1&&!o);k.querySelector('.ko-kh').setAttribute('aria-expanded',o?'true':'false')});var put=document.getElementById('ko-put');if(put){[].slice.call(put.children).forEach(function(li,i){li.classList.toggle('aktivan',i===n-1);li.classList.toggle('gotov',i<n-1);if(i===n-1)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current')})}sazmi()}
    function vr(n){return form[n]?form[n].value.trim():''}
    function sazmi(){
      var s1=koraci[0].querySelector('.ko-ks'),s2=koraci[1].querySelector('.ko-ks');
      s1.textContent=dosao>1?(vr('ime')+' '+vr('prezime')+', '+vr('grad')):'';
      s2.textContent=dosao>2?pl():'';
      var pg=document.getElementById('ko-pregled');
      if(pg)pg.textContent=dosao>2?(vr('ime')+' '+vr('prezime')+' · '+vr('adresa')+', '+vr('pb')+' '+vr('grad')+' · '+vr('mail')+(EN_?' · payment: '+({'Kartica':'Card','Pouzeće':'Cash on delivery','Uplata po predračunu':'Bank transfer (pro forma invoice)'}[pl()]||pl()):' · plaćanje: '+pl())):'';
    }
    function provjeriK1(){
      var g=koraci[0].querySelector('.ko-kgreska');g.hidden=true;
      var polja=[].slice.call(koraci[0].querySelectorAll('[required]'));
      polja.forEach(function(f){f.removeAttribute('aria-invalid')});
      var prazno=polja.filter(function(f){return !f.value.trim()});
      if(prazno.length){prazno.forEach(function(f){f.setAttribute('aria-invalid','true')});g.hidden=false;g.textContent=T_('Ispuni označena polja.','Please fill in the highlighted fields.');prazno[0].focus();return false}
      if(!/^\S+@\S+\.\S+$/.test(form.mail.value)){form.mail.setAttribute('aria-invalid','true');g.hidden=false;g.textContent='Provjeri e-adresu.';form.mail.focus();return false}
      return true;
    }
    koraci.forEach(function(k,i){
      k.querySelector('.ko-kh').addEventListener('click',function(){if(i+1<=dosao)otvoriK(i+1)});
      var d=k.querySelector('.ko-dalje');
      if(d)d.addEventListener('click',function(){
        if(i===0&&!provjeriK1())return;
        dosao=Math.max(dosao,i+2);otvoriK(i+2);
        var t=koraci[i+1].getBoundingClientRect().top;if(t<80||t>innerHeight*.6)window.scrollTo({top:window.scrollY+t-90,behavior:'smooth'});
      });
    });
    window.koOtvoriZa=function(el){var k=el&&el.closest('.ko-korak');if(!k)return;var n=+k.dataset.k;dosao=Math.max(dosao,n);otvoriK(n)};
    otvoriK(1);
    crtaj2();
  }
})();
/* zaglavlje se sakrije pri skrolanju prema dolje, vrati pri skrolanju prema gore */
(function(){
  var z=document.querySelector('.zaglavlje');if(!z)return;
  var zadnji=window.scrollY,cekaj=false;
  function a(){
    cekaj=false;var y=Math.max(0,window.scrollY),d=y-zadnji;
    if(document.documentElement.classList.contains('meni-otv')||y<80){z.classList.remove('skriveno')}
    else if(d>6){z.classList.add('skriveno')}
    else if(d<-6){z.classList.remove('skriveno')}
    if(Math.abs(d)>6)zadnji=y;
  }
  window.addEventListener('scroll',function(){if(!cekaj){cekaj=true;requestAnimationFrame(a)}},{passive:true});
})();

(function(){var o=document.getElementById('pn-okret');if(!o)return;var l=o.querySelector('.pn-lice');
function t(v){o.classList.toggle('okrenuto',v);l.setAttribute('aria-expanded',v)}
l.addEventListener('click',function(){t(true)});var n=o.querySelector('.pn-nalicje');n.addEventListener('click',function(e){if(!e.target.closest('a'))t(false)});n.setAttribute('role','button');n.setAttribute('tabindex','0');n.setAttribute('aria-label','Okreni fotografiju natrag');n.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target===n){e.preventDefault();t(false)}});})();
(function(){var ol=document.querySelector('ol.put');if(!ol)return;
var g=document.createElement('img');g.className='put-teg';g.src=B_+'img/teglica-mala.webp';g.alt='';g.setAttribute('aria-hidden','true');g.width=50;g.height=50;ol.appendChild(g);
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,tick=false;
function u(){tick=false;var r=ol.getBoundingClientRect(),vh=innerHeight,H=r.height-50;
var p=Math.max(0,Math.min(1,(vh*.55-r.top)/Math.max(1,r.height)));
var y=p*H;g.style.transform='translateY('+y+'px) rotate('+(rm?0:Math.sin(p*14)*7)+'deg)';ol.style.setProperty('--h',Math.max(0,y+25-8)+'px')}
function q(){if(!tick){tick=true;requestAnimationFrame(u)}}
addEventListener('scroll',q,{passive:true});addEventListener('resize',q);u();})();
(function(){var o=document.getElementById('pn-okret');if(!o||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
var last=scrollY,vel=0,sw=0,run=false,vis=false;
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)go()},{rootMargin:'100px'}).observe(o);
function go(){if(!run){run=true;requestAnimationFrame(f)}}
function f(){var y=scrollY;vel=vel*.8+(y-last)*.2;last=y;
sw+=(Math.max(-1,Math.min(1,vel/14))*5-sw)*.12;
var r=o.getBoundingClientRect(),p=(r.top+r.height/2-innerHeight/2)/innerHeight;
o.style.setProperty('--sr',sw.toFixed(2)+'deg');o.style.setProperty('--sy',(Math.max(-1,Math.min(1,p))*-14+Math.max(-1,Math.min(1,vel/14))*-8).toFixed(1)+'px');
if(vis||Math.abs(sw)>.02){requestAnimationFrame(f)}else run=false}
addEventListener('scroll',go,{passive:true});})();

(function(){var h=document.getElementById('pn-hrpa');if(!h)return;var k=[].slice.call(h.querySelectorAll('.pn-kart'));
function st(){k.forEach(function(b){b.setAttribute('data-p',b.dataset.p)})}
h.addEventListener('click',function(e){var b=e.target.closest('.pn-kart');if(!b)return;
k.forEach(function(x){x.dataset.p=(+x.dataset.p+k.length-1)%k.length});if(e.detail>0)b.blur();});
})();
(function(){[].forEach.call(document.querySelectorAll('.jez a'),function(a){a.addEventListener('click',function(){if(location.hash){a.href=a.getAttribute('href').split('#')[0]+location.hash}})})})();
