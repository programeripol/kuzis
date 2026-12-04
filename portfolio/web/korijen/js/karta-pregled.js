(function(){
var wrap=document.getElementById('karta-pregled');
if(!wrap||!window.PT)return;
var started=false;
function css(h){var l=document.createElement('link');l.rel='stylesheet';l.href=h;document.head.appendChild(l)}
function start(){
  if(started)return;started=true;
  var V=window.KP_V||'';
  var B_=document.documentElement.lang==='en'?'../':'';css(B_+'css/leaflet.css'+V);css(B_+'css/markercluster.css'+V);
  var s=document.createElement('script');s.src=B_+'js/leaflet.js'+V;
  s.onload=function(){var s2=document.createElement('script');s2.src=B_+'js/markercluster.js'+V;s2.onload=gotovo;document.head.appendChild(s2)};
  function gotovo(){
    var map=L.map(wrap,{zoomControl:false,dragging:false,touchZoom:false,doubleClickZoom:false,scrollWheelZoom:false,boxZoom:false,keyboard:false,tap:false});
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
    var pts=window.PT;
    var grupa=L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:48,zoomToBoundsOnClick:false,spiderfyOnMaxZoom:false,
      iconCreateFunction:function(c){return L.divIcon({className:'klaster-okvir',iconSize:[44,44],html:'<span class="klaster">'+c.getChildCount()+'</span>'})}});
    var ic=L.divIcon({className:'pt-okvir',iconSize:[16,16],iconAnchor:[8,8],html:'<span class="pt"></span>'});
    pts.forEach(function(p){grupa.addLayer(L.marker(p,{icon:ic,interactive:false,keyboard:false}))});
    map.addLayer(grupa);
    map.fitBounds(L.latLngBounds(pts),{padding:[10,10],maxZoom:9});
    wrap.classList.add('spremna');
  }
  document.head.appendChild(s);
}
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();start()}},{rootMargin:'600px 0px'});
  io.observe(wrap);
}else start();
})();
