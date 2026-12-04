var EN_=document.documentElement.lang==='en';function T_(h,e){return EN_?e:h}
(function(){
  var D=window.TRG,el=document.getElementById('karta');
  if(!D||!el||!window.L)return;
  document.getElementById('karta-ne').style.display='none';
  var map=L.map(el,{scrollWheelZoom:false,dragging:!L.Browser.mobile}).setView([44.2,16.0],7);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
    maxZoom:19,
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);
  map.on('click',function(){map.scrollWheelZoom.enable()});
  map.on('mouseout',function(){map.scrollWheelZoom.disable()});
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function gm(q){return 'https://www.google.com/maps/search/'+encodeURIComponent(q)}
  var grupa=L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:42,spiderfyOnMaxZoom:true,zoomToBoundsOnClick:true,
    iconCreateFunction:function(c){return L.divIcon({className:'klaster-okvir',iconSize:[44,44],html:'<span class="klaster">'+c.getChildCount()+'</span>'})}});
  var icon=L.divIcon({className:'pin-okvir',iconSize:[34,42],iconAnchor:[17,40],popupAnchor:[0,-36],html:'<span class="pin"><i></i></span>'});
  var markers=D.map(function(p,i){
    var q=p.a?p.a:(p.s+' '+p.m);
    var html='<div class="skok"><h4>'+esc(p.s)+'</h4><p>'+esc(p.a?p.m:p.m)+(p.a?'<br><small>'+esc(p.a)+'</small>':'')+'</p><a href="'+gm(p.s+' '+(p.a||p.m))+'" target="_blank" rel="noopener"'+T_('Otvori u Google kartama','Open in Google Maps')+'</a></div>';
    var m=L.marker([p.lat,p.lng],{icon:icon,title:p.s+', '+p.m,keyboard:true}).bindPopup(html,{maxWidth:280,autoPanPadding:[24,24]});
    m._r=p.r;return m});
  map.addLayer(grupa);
  var fq=document.getElementById('f-q');
  function nz(t){return String(t||'').toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
  var blob=D.map(function(p){return nz(p.s+' '+p.m+' '+p.a+' '+p.g)});
  var fg=document.getElementById('f-grad'),ft=document.getElementById('f-trg'),fr=document.getElementById('f-reset');
  function ok(i){var p=D[i];var q=nz(fq.value.trim());return (!fg.value||p.g===fg.value)&&(!ft.value||p.s===ft.value)&&(!q||blob[i].indexOf(q)>-1)}
  var origOpt=new Map();
  [fg,ft].forEach(function(sel){origOpt.set(sel,Array.prototype.map.call(sel.options,function(o){return {v:o.value,t:o.textContent}}))});
  function usk(){
    [[fg,'g',ft,'s'],[ft,'s',fg,'g']].forEach(function(c){
      var sel=c[0],k=c[1],other=c[2],ko=c[3],cur=sel.value;
      var lst=origOpt.get(sel).filter(function(o){return !o.v||!other.value||D.some(function(p){return p[k]===o.v&&p[ko]===other.value})});
      if(lst.length===sel.options.length&&Array.prototype.every.call(sel.options,function(o,n){return o.value===lst[n].v}))return;
      sel.innerHTML='';
      lst.forEach(function(o){var e=document.createElement('option');e.value=o.v;e.textContent=o.t;sel.appendChild(e)});
      sel.value=cur;
    });
  }
  function show(){
    usk();
    grupa.clearLayers();
    var vis=markers.filter(function(m,i){return ok(i)});
    grupa.addLayers(vis);
    var f=!!(fg.value||ft.value||fq.value.trim());if(fr)fr.hidden=!f;
    var qq=fq.value.trim(),ak=[];if(fg.value)ak.push(T_('Grad: ','City: ')+fg.value);if(ft.value)ak.push(T_('Trgovina: ','Store: ')+ft.value);if(qq)ak.push(EN_?'Search: “'+qq+'”':'Pretraga: „'+qq+'“');
    var akEl=document.getElementById('f-aktivno');if(akEl){akEl.textContent=ak.join('  ·  ');akEl.hidden=!ak.length}

    var q=nz(fq.value.trim());
    function sv(n){return !fg.value&&(!ft.value||ft.value===n)&&(!q||nz(n).indexOf(q)>-1||(q.length>1&&nz(n).indexOf(q)===0))}
    var sparOn={Spar:false,Interspar:false};var sparVis=false;
    document.getElementById('nema').hidden=vis.length>0||sparVis;
    var rows=[].slice.call(document.querySelectorAll('.pr-red')),shown=[];
    rows.forEach(function(c){
      var o;if(c.dataset.sparbox){[].forEach.call(c.querySelectorAll('[data-spar]'),function(a){a.hidden=!sparOn[a.dataset.spar]});o=sparVis}else o=ok(+c.dataset.i);
      c.dataset.o=o?'1':'';c.hidden=!o;if(o)shown.push(c);
    });
    document.getElementById('lista-broj').textContent=shown.length;
    var vise=document.getElementById('lista-vise'),LIM=8;
    if(shown.length>LIM&&!window._svi&&!f){shown.forEach(function(c,i){if(i>=LIM)c.hidden=true});vise.hidden=false;vise.textContent=T_('Prikaži sve (','Show all (')+shown.length+')'}
    else vise.hidden=true;
    if(!vis.length)return;
    var bb=L.latLngBounds(vis.map(function(m){return m.getLatLng()}));
    if(vis.length===1||bb.getSouthWest().equals(bb.getNorthEast()))map.setView(bb.getCenter(),f?12:11);else map.fitBounds(bb,{padding:[40,40],maxZoom:12});
  }
  [fg,ft].forEach(function(s){s.addEventListener('change',show)});
  /* prijedlozi dok upisuješ */
  var sug=document.getElementById('f-sug'),items=[],act=-1;
  var uni={};
  D.forEach(function(p){
    uni['g|'+p.g]={t:T_('Grad','City'),l:p.g,sub:T_('Sve trgovine u gradu','All stores in the city'),k:'g',v:p.g};
    uni['s|'+p.s]={t:T_('Trgovina','Store'),l:p.s,sub:T_('Sve lokacije','All locations'),k:'s',v:p.s};
  });
  var heads=Object.keys(uni).map(function(k){var u=uni[k];u.n=nz(u.l);return u});
  var locs=D.map(function(p,i){return {t:T_('Dućan','Shop'),l:p.s,sub:(p.a||p.m),k:'l',i:i,n:nz(p.s+' '+p.m+' '+p.a+' '+p.g)}});
  var sp=[{t:T_('Trgovina','Store'),l:'Spar',sub:T_('Supermarketi','Supermarkets'),k:'p',v:'Spar',n:'spar'},{t:T_('Trgovina','Store'),l:'Interspar',sub:T_('Hipermarketi','Hypermarkets'),k:'p',v:'Interspar',n:'interspar spar'}];
  var all=heads.concat(sp).concat(locs);
  function close(){sug.hidden=true;fq.setAttribute('aria-expanded','false');act=-1}
  function draw(){
    var q=nz(fq.value.trim());
    if(!q){close();return}
    var rank={g:0,s:1,p:2,l:3};
    items=all.filter(function(u){return u.n.indexOf(q)>-1}).sort(function(x,y){
      var A=x.n.indexOf(q)===0?0:1,B=y.n.indexOf(q)===0?0:1;
      return (rank[x.k]-rank[y.k])||(A-B)||(x.l<y.l?-1:x.l>y.l?1:0)}).slice(0,12);
    if(!items.length){close();return}
    sug.innerHTML=items.map(function(u,i){return '<li role="option" id="sug'+i+'" data-i="'+i+'"><span>'+esc(u.l)+(u.sub?'<small>'+esc(u.sub)+'</small>':'')+'</span><em>'+u.t+'</em></li>'}).join('');
    sug.hidden=false;fq.setAttribute('aria-expanded','true');act=-1;
  }
  function pick(i){
    var u=items[i];if(!u)return;
    if(u.k==='g'){fg.value=u.v;ft.value='';fq.value=''}
    else if(u.k==='s'){ft.value=u.v;fg.value='';fq.value=''}
    else if(u.k==='p'){fg.value='';ft.value=u.v;fq.value=''}
    else{var p=D[u.i];fg.value=p.g;ft.value=p.s;fq.value=''}
    close();show();
    if(u.k==='l'){var m=markers[u.i];
      document.querySelector('.karta-okvir').scrollIntoView({behavior:'smooth',block:'center'});
      setTimeout(function(){grupa.zoomToShowLayer(m,function(){m.openPopup()})},450)}
  }
  function mark(){[].forEach.call(sug.children,function(li,i){li.classList.toggle('akt',i===act)});
    if(act>-1)fq.setAttribute('aria-activedescendant','sug'+act);else fq.removeAttribute('aria-activedescendant')}
  fq.addEventListener('input',function(){draw();show()});
  fq.addEventListener('focus',draw);
  fq.addEventListener('keydown',function(e){
    if(sug.hidden)return;
    if(e.key==='ArrowDown'){e.preventDefault();act=(act+1)%items.length;mark()}
    else if(e.key==='ArrowUp'){e.preventDefault();act=(act<=0?items.length:act)-1;mark()}
    else if(e.key==='Enter'){if(act>-1){e.preventDefault();pick(act)}else{close()}}
    else if(e.key==='Escape'){close()}
  });
  sug.addEventListener('mousedown',function(e){var li=e.target.closest('li');if(li){e.preventDefault();pick(+li.dataset.i)}});
  document.addEventListener('click',function(e){if(!e.target.closest('.trazi-polje'))close()});
  if(fr)fr.addEventListener('click',function(){fg.value='';ft.value='';fq.value='';show()});
  document.getElementById('lista-vise').addEventListener('click',function(){window._svi=true;show()});
  document.getElementById('prodavci').addEventListener('click',function(e){
    var b=e.target.closest('[data-karta]');if(!b)return;var m=markers[+b.dataset.karta];if(!m)return;
    document.querySelector('.karta-okvir').scrollIntoView({behavior:'smooth',block:'center'});
    setTimeout(function(){grupa.zoomToShowLayer(m,function(){m.openPopup()})},450);
  });
  show();
  setTimeout(function(){map.invalidateSize();show()},250);
})();
