(function(){
var story=document.querySelector(".tg-story");
if(!story)return;
var started=false;
function start(){
if(started)return;started=true;
var sticky=story.querySelector(".tg-sticky");
var scene=story.querySelector(".scene");
var jar=story.querySelector("#tg-jar");
var lid=story.querySelector("#tg-lid");
var cylinder=story.querySelector("#tg-lid-cylinder");
var notes=story.querySelectorAll(".annotation");
var A=(document.documentElement.lang==="en"?"../":"")+"img/";
var V=window.TG_V||"";
var jarSrc=A+"tg-1.webp"+V, vegetableAtlas=A+"tg-2.webp"+V, saltAtlas=A+"tg-3.webp"+V, lidTexture=A+"tg-4.webp"+V;
["#tg-jar img","#tg-mouth img"].forEach(function(s){story.querySelector(s).src=jarSrc});
var pieceData=[
[[38,47,162,161],101.94532,242.2842283951,66.17,-20],
[[241,40,177,167],170.15132,358.7617796610,76.35,15],
[[418,63,167,101],220.64412,358.3910718563,19.342,-30],
[[649,59,162,130],131.87452,467.0140123457,35.63,20],
[[879,55,115,134],303.10212,415.6047391304,55.99,-12],
[[1094,77,93,93],261.72042,266.2575,17.815,18],
[[19,245,190,169],139,302.5706315789,81.44,-15],
[[209,264,182,128],248.53732,447.8614285714,66.17,17],
[[483,292,79,80],160.07312,231.7067088608,30.54,-15],
[[653,268,149,130],397.97972,288.2657718121,45.81,25],
[[872,272,126,115],291.44602,483.8045039683,27.995,-12],
[[1097,289,90,89],139,350.3980277778,27.995,18],
[[28,446,174,173],166.58832,442.7605632184,46.828,-14],
[[279,490,95,86],88.76222,292.7924736842,22.905,20],
[[454,475,137,119],248.84272,319.2287956204,50.9,-18],
[[663,453,137,165],204.61062,346.8615510949,33.085,-20],
[[868,476,154,115],221.10222,550.3968344156,33.085,15],
[[1114,492,76,83],237.33932,223.5617763158,15.27,-25],
[[20,644,184,175],80.77092,195.8412228261,86.53,-20],
[[247,657,142,143],176.46292,239.1944718310,96.71,20],
[[455,665,148,130],195.80492,396.8779054054,76.35,-15],
[[669,671,134,127],142.71622,501.5275559701,43.265,-20],
[[869,637,156,181],348.91212,403.0186217949,55.99,20],
[[1109,686,76,91],400.83012,231.9334868421,25.45,-15],
[[26,853,172,180],139,403.5395348837,61.08,-16],
[[272,882,109,120],251.69312,439.0489908257,30.54,15],
[[472,883,107,114],243.09102,524.7652803738,33.085,-22],
[[640,846,169,173],189.59512,465.0762130178,81.44,20],
[[870,881,140,115],246.60312,306.7957142857,40.72,30],
[[1097,880,104,112],340.76812,380.6846153846,35.63,-25],
[[63,1101,93,80],83.41772,266.0522580645,15.27,20],
[[277,1102,86,81],282.94572,431.4812674419,19.342,-15],
[[483,1099,77,88],346.01082,471.13,17.815,20],
[[677,1084,95,113],259.02272,524.2267368421,30.54,-22],
[[868,1068,141,135],274.80172,550.7830851064,35.63,15],
[[1086,1097,119,93],252.96562,561.9907773109,27.995,20]
];
var vegetables=pieceData.map(function(data,index){
var box=data[0],x=data[1],y=data[2],width=data[3],angle=data[4];
var element=document.createElement("div");
element.className="sprite ingredient";
var scale=width/box[2];
var height=box[3]*scale;
Object.assign(element.style,{left:x+"px",top:y+"px",width:width+"px",height:height+"px"});
var image=new Image();
image.src=vegetableAtlas;image.alt="";image.draggable=false;
Object.assign(image.style,{position:"absolute",width:"1254px",height:"1254px",maxWidth:"none",left:"0",top:"0",transformOrigin:"0 0",transform:"scale("+scale+") translate("+(-box[0])+"px, "+(-box[1])+"px)",filter:"url(#tg-clean-alpha)"});
element.append(image);scene.append(element);
return{element:element,x:x,y:y,width:width,height:height,index:index,angle:angle};
});
var saltData=[
[185,265,[75,76,298,324],11,27],
[290,230,[543,50,230,360],13,-21],
[350,315,[922,137,373,191],9,16],
[130,360,[1398,97,315,270],14,53],
[260,370,[67,523,304,309],10,5],
[320,410,[513,549,308,251],12,42],
[195,465,[973,549,256,235],15,-6],
[285,505,[75,76,298,324],11,31],
[335,540,[543,50,230,360],13,-17],
[295,545,[922,137,373,191],9,20],
[424,529,[1398,97,315,270],14,-28],
[130,315,[67,523,304,309],10,9],
[310,320,[513,549,308,251],12,46],
[230,430,[973,549,256,235],15,-2]
];
var salt=saltData.map(function(data,index){
var cx=data[0],cy=data[1],box=data[2],width=data[3],angle=data[4];
var height=box[3]*width/box[2];
var x=cx-width/2,y=cy-height/2;
var grain=document.createElement("div");
grain.className="salt-real";
Object.assign(grain.style,{left:x+"px",top:y+"px",width:width+"px",height:height+"px"});
var image=new Image();
image.src=saltAtlas;image.alt="";image.draggable=false;
var scale=width/box[2];
Object.assign(image.style,{position:"absolute",width:(1774*scale)+"px",height:(887*scale)+"px",left:(-box[0]*scale)+"px",top:(-box[1]*scale)+"px",maxWidth:"none",filter:"url(#tg-clean-alpha)"});
grain.append(image);scene.append(grain);
return{cx:cx,cy:cy,width:width,height:height,x:x,y:y,angle:angle,grain:grain,index:index};
});
var topFace=new Image();
topFace.src=lidTexture;topFace.alt="";
Object.assign(topFace.style,{position:"absolute",width:"464.31px",height:"232.16px",left:(-36*212/810)+"px",top:"-9.42px",maxWidth:"none"});
story.querySelector("#tg-lid-top3d").append(topFace);
var innerFace=new Image();
innerFace.src=lidTexture;innerFace.alt="";
Object.assign(innerFace.style,{position:"absolute",width:"219%",height:"114.2%",left:"-114.2%",top:"-4.9%",maxWidth:"none"});
story.querySelector("#tg-lid-bottom3d").append(innerFace);
var originalLabel=new Image();
originalLabel.src=jarSrc;originalLabel.alt="Korijen";
Object.assign(originalLabel.style,{position:"absolute",width:"783.2px",height:"1488.08px",left:"-306.04px",top:"-161.39px",maxWidth:"none"});
story.querySelector("#tg-label").append(originalLabel);
for(var index=0;index<64;index++){
var panel=document.createElement("div");
panel.className="lid-side3d";
var ang=index*360/64;
var light=Math.round(24+15*Math.cos(ang*Math.PI/180));
panel.style.transform="rotateZ("+ang+"deg) translateY(-105px) rotateX(90deg)";
panel.style.background="linear-gradient(180deg,#0b0c0b 0%,rgb("+(light+10)+","+(light+10)+","+(light+9)+") 7%,#111211 17%,rgb("+light+","+light+","+light+") 46%,#101110 80%,#050605 94%,#1e201e 98%,#080908 100%)";
cylinder.append(panel);
}
var reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");
var clamp=function(v){return Math.max(0,Math.min(1,v))};
var smooth=function(v){var t=clamp(v);return t*t*(3-2*t)};
var interval=function(v,s,e){return smooth((v-s)/(e-s))};
var framePending=false,progress=0,S=1;var wrapEl=story.querySelector(".scene-wrap");
var TG_KF=window.TG_KF||[];
function kfOffset(r){var k=window.TG_KF||TG_KF;if(!k.length)return 0;if(r<=k[0][0])return k[0][1];for(var i=1;i<k.length;i++){if(r<=k[i][0]){var a=k[i-1],b=k[i],t=(r-a[0])/(b[0]-a[0]);t=t*t*(3-2*t);return a[1]+(b[1]-a[1])*t}}return k[k.length-1][1]}
window.TG_RENDER=function(){schedule()};
function headerH(){var h=document.querySelector(".zaglavlje");return h?h.getBoundingClientRect().height:0}
function render(){
framePending=false;
var rect=story.getBoundingClientRect();
var travel=story.offsetHeight-sticky.offsetHeight;
var T0=444,wr=wrapEl.getBoundingClientRect();var jarY=wr.top+(678-T0)*S;var rawIn=window.TG_RAW!=null?window.TG_RAW:(reducedMotion.matches?1:Math.max(0,Math.min(1.3,(innerHeight*.8-jarY)/(innerHeight*.59))));var HE=.35,H0=.431,HA=.106;var raw=window.TG_RAW!=null?rawIn:(rawIn<=H0?rawIn:(rawIn<=H0+HE?H0+(rawIn-H0)*HA/HE:rawIn-HE+HA));
var envK=smooth((raw-.14)/.20)*(1-smooth((raw-.70)/.14));var TOPCUT=T0-300*envK;
wrapEl.style.height=((885-TOPCUT)*S)+"px";
progress=reducedMotion.matches?.4:clamp((raw-.03)/1.18);
var lidPhase=progress<=.5?progress:.32-.26*clamp((progress-.55)/.145);
var drop=0;
scene.style.transform="translate(-50%, calc(-50% - "+(TOPCUT*S/2)+"px + "+kfOffset(raw)+"px)) scale("+S+")";
jar.style.clipPath="inset("+(60*(1-interval(lidPhase,.18,.205)))+"px 0 0)";
var unscrew=interval(lidPhase,0,.18);
var lift=1-Math.pow(1-clamp((lidPhase-.18)/.14),2);
var lidAway=lift,threadOffset=unscrew;
var lidX=164*lidAway+22*Math.sin(Math.PI*lidAway);
var freeTurn=1-Math.pow(1-clamp((lidPhase-.18)/.13),2);
var underside=freeTurn;
var flipAngle=85+377*underside;
var radians=Math.PI/180;
var roll=12*underside*radians,tilt=flipAngle*radians,yaw=22*Math.sin(Math.PI*freeTurn)*radians;
var normalY=Math.sin(roll)*Math.sin(yaw)-Math.cos(roll)*Math.sin(tilt)*Math.cos(yaw);
var halfDepth=15;
cylinder.style.setProperty("--lid-half-depth",halfDepth+"px");
var lidHalfHeight=(106*Math.sqrt(Math.max(0,1-normalY*normalY))+halfDepth*Math.abs(normalY))*1.08;
var closedHalfHeight=(106*Math.cos(85*radians)+15*Math.sin(85*radians))*1.08;
var seat=26*(1-lidAway);
var lidY=seat+Math.min(-244*lidAway-9*threadOffset,closedHalfHeight-lidHalfHeight-9*threadOffset-70*underside);
lid.style.transform="translate("+lidX+"px, "+lidY+"px)";
cylinder.style.transform="rotateZ("+(12*underside)+"deg) rotateX("+flipAngle+"deg) rotateY("+(22*Math.sin(Math.PI*freeTurn))+"deg) rotateZ("+(-360*unscrew-18*Math.sin(Math.PI*freeTurn)-12*underside)+"deg)";
var fanRelease=interval(freeTurn,.12,.82);
var clearanceRelease=interval(freeTurn,.4,.86);
var lidCeiling=573+lidY+lidHalfHeight+5;
function clearLid(centerY,width,height,scale,angle){
var a=angle*Math.PI/180;
var halfHeight=(Math.abs(Math.sin(a))*width+Math.abs(Math.cos(a))*height)*scale/2;
var below=Math.max(centerY,lidCeiling+halfHeight);
return below+(centerY-below)*clearanceRelease;
}
vegetables.forEach(function(item){
var delay=(item.index%6)*.001+Math.floor(item.index/6)*.0005;
var reveal=interval(progress,.18+delay,.33+delay);
var returning=interval(progress,.46+delay,.57+delay);
var spread=reveal*(1-returning);
var rise=interval(spread,0,.24);
var fan=interval(spread,.04,.82)*fanRelease;
var arc=Math.sin(spread*Math.PI);
var centerX=260+(item.x+item.width/2-260)*fan+Math.sin(spread*Math.PI*2+item.index*1.7)*15*arc;
var centerY=578-105*rise+(item.y+item.height/2-473)*fan-Math.sin(spread*Math.PI*2+item.index*.8)*12*arc;
var scale=.35+.65*spread;
var angle=item.angle*fan+(1-spread)*(item.index%2?55:-55);
if(progress<.34)centerY=clearLid(centerY,item.width,item.height,scale,angle);
var dx=centerX-item.x-item.width/2,dy=centerY-item.y-item.height/2;
item.element.style.transform="translate("+dx+"px, "+dy+"px) scale("+scale+") rotate("+angle+"deg)";
item.element.style.opacity=String(interval(reveal,0,.24)*(1-interval(returning,.73,1)));
});
salt.forEach(function(item){
var delay=item.index*.0007;
var spread=interval(progress,.18+delay,.34+delay)*(1-interval(progress,.47+delay,.58+delay));
var fan=spread*fanRelease;
var dx=(260-item.cx)*(1-fan)+Math.sin(fan*Math.PI)*Math.sin(item.index)*9;
var centerY=578+(item.cy-578)*fan;
if(progress<.34)centerY=clearLid(centerY,item.width,item.height,.3+.7*spread,item.angle*spread);
var dy=centerY-item.cy;
item.grain.style.transform="translate("+dx+"px, "+dy+"px) scale("+(.3+.7*spread)+") rotate("+(item.angle*spread)+"deg)";
item.grain.style.opacity=String(spread);
});
var noteProgress=interval(progress,.30,.345)*(1-interval(progress,.43,.47));
notes.forEach(function(note,index){
var visible=interval(noteProgress,index*.12,.7+index*.12);
note.style.opacity=String(visible);
note.style.setProperty("--draw",String(1-visible));
});
}
function schedule(){if(!framePending){framePending=true;requestAnimationFrame(render)}}
function resize(){
var wrap=story.querySelector(".scene-wrap");
S=Math.min(wrap.clientWidth/500,1);
schedule();
schedule();
}
addEventListener("scroll",schedule,{passive:true});
addEventListener("resize",resize);
if(reducedMotion.addEventListener)reducedMotion.addEventListener("change",resize);
resize();
}
if("IntersectionObserver" in window){
var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();start()}},{rootMargin:"1200px 0px"});
io.observe(story);
}else start();
})();
