(function(){
  var el=document.getElementById('imenik-podaci'); if(!el) return;
  var D=JSON.parse(el.textContent), ul=document.getElementById('imenik'), br=document.getElementById('imenik-broj');
  var f={t:document.getElementById('f-tekst'),v:document.getElementById('f-vrsta'),z:document.getElementById('f-zup'),c:document.getElementById('f-cijena')};
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function datum(d){if(!d)return'';var p=d.split('-');return p[2]+'.'+p[1]+'.'+p[0]+'.'}
  function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d')}
  function prolazi(r){
    var q=norm(f.t.value.trim());
    if(q && norm([r.naziv,r.grad,r.zupanija,r.vrsta,r.napomena,r.opis_cijene].join(' ')).indexOf(q)<0) return false;
    if(f.v.value && r.vrsta!==f.v.value) return false;
    if(f.z.value && r.zupanija!==f.z.value) return false;
    var c=f.c.value, p=r.cijena;
    if(c==='0') return p===0;
    if(c==='upit') return p===null||p===undefined;
    if(c==='placeno') return p>0;
    if(c) return p!==null&&p!==undefined&&p<=+c;
    return true;
  }
  function crtaj(){
    var x=D.filter(prolazi);
    br.textContent=x.length+(x.length===1?' unos':(x.length%10>=2&&x.length%10<=4&&(x.length%100<12||x.length%100>14)?' unosa':' unosa'));
    ul.innerHTML=x.map(function(r){
      var cij = r.cijena===0 ? '<span class="znacka zel">'+(r.opis_cijene.indexOf('HZZO')>=0?'HZZO':'Besplatno')+'</span>' : (r.cijena>0 ? '<span class="znacka">od '+r.cijena+' €</span>' : '<span class="znacka siva">Cijena na upit</span>');
      var greska='mailto:u.ljubav@gmail.com?subject='+encodeURIComponent('Ispravak u imeniku: '+r.naziv)+'&body='+encodeURIComponent('Unos: '+r.naziv+', '+r.grad+' ('+r.vrsta+')\n\nŠto treba ispraviti:\n');
      return '<li class="unos"><div class="unos-vrh"><span class="unos-vrsta">'+esc(r.vrsta)+'</span>'+cij+'</div>'+
        '<h3>'+esc(r.naziv)+'</h3><p class="unos-grad">'+esc(r.grad)+(r.zupanija&&r.zupanija!==r.grad&&r.zupanija!=='Grad Zagreb'?', '+esc(r.zupanija):'')+'</p>'+
        (r.opis_cijene&&r.cijena!==0?'<p>'+esc(r.opis_cijene)+'</p>':'')+(r.cijena===0&&r.opis_cijene?'<p>'+esc(r.opis_cijene)+'</p>':'')+
        (r.napomena?'<p>'+esc(r.napomena)+'</p>':'')+
        '<p class="unos-dno">'+(r.url?'<a href="'+esc(r.url)+'" target="_blank" rel="noopener">Web pružatelja</a>':'')+
        '<a href="'+greska+'">Prijavi grešku</a></p>'+
        '<p class="unos-prov">'+(r.provjereno?'Provjereno '+datum(r.provjereno):'Još nije provjereno')+'</p></li>';
    }).join('') || '<li class="unos"><p>Nema unosa za ovaj odabir. Probaj širi filter ili nam <a href="mailto:u.ljubav@gmail.com">javi</a> koga tražiš.</p></li>';
  }
  ['input','change'].forEach(function(e){document.getElementById('filteri').addEventListener(e,crtaj)});
  crtaj();
  var o=document.getElementById('obrazac-pruzatelj');
  if(o) o.addEventListener('submit',function(e){
    e.preventDefault(); var b='';
    Array.prototype.forEach.call(o.elements,function(i){if(i.name)b+=i.name+': '+i.value+'\n'});
    location.href='mailto:u.ljubav@gmail.com?subject='+encodeURIComponent('Prijava u imenik: '+o.elements.Naziv.value)+'&body='+encodeURIComponent(b);
  });
})();
