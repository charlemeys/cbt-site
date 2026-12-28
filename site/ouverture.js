/* Ouverture "La rencontre" : la main se leve, les deux personnes l'entourent,
   le Cameroun se pose dans la paume, puis le logo rejoint l'en-tete. Premiere visite seulement. */
(function(){
var d=document,de=d.documentElement;if(!de.classList.contains('intro')){return}
var cu=d.querySelector('.curtain'),done=false;
function open(){if(!de.classList.contains('ouv')){de.classList.add('ouv');window.dispatchEvent(new Event('cbt-ouvert'))}}
function end(){done=true;open();if(cu){cu.style.display='none'}}
if(!cu||(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){end();return}
var g=d.getElementById('oG'),E=g.children,wm=cu.querySelector('.owm'),lt=wm.querySelectorAll('b span'),sub=wm.querySelector('i'),lg=d.querySelector('.hdr .lgi'),hd=d.getElementById('hdr');
function cl(x){return x<0?0:x>1?1:x}
function p(t,a,l){return cl((t-a)/l)}
function out(x){return 1-Math.pow(1-x,4)}
function io(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function mx(a,b,k){return a+(b-a)*k}
function set(e,x,y,r,ox,oy,o){e.setAttribute('transform','translate('+(ox+x)+' '+(oy+y)+') rotate('+r+') translate('+(-ox)+' '+(-oy)+')');e.style.opacity=o}
var EX=2.55,END=3.75;
function frame(t){
var W=window.innerWidth,H=window.innerHeight,z=Math.min(H*.5,W*.95),big=z/1000,r=lg.getBoundingClientRect(),hh=hd.offsetHeight,k=io(p(t,EX,.95));
var a=out(p(t,0,1)),b=out(p(t,.3,1)),b2=out(p(t,.42,1)),c=out(p(t,.45,1)),c2=out(p(t,.57,1)),f=p(t,1.15,.5),n=Math.sin(p(t,1.6,.5)*Math.PI)*16;
set(E[0],mx(760,0,c),mx(-160,0,c),mx(42,0,c),815,420,p(t,.45,.25));
set(E[1],mx(700,0,c2),mx(-260,0,c2),0,0,0,p(t,.55,.25));
set(E[2],mx(-760,0,b),mx(120,0,b),mx(-38,0,b),312,930,p(t,.3,.25));
set(E[3],mx(-760,0,b2),mx(-60,0,b2),0,0,0,p(t,.4,.25));
set(E[4],0,mx(760,0,a)+n,mx(-26,0,a),405,1000,1);
set(E[5],0,mx(-150,0,f*f)+n,0,0,0,p(t,1.15,.25));
var sc=big*Math.pow(r.width/1000/big,k);
g.setAttribute('transform','translate('+mx(W/2,r.left+r.width/2,k)+' '+mx(H*.41,r.top+r.height/2,k)+') scale('+sc+') translate(-500 -500)');
cu.style.clipPath='inset(0 0 '+((H-hh)*k).toFixed(1)+'px 0)';
wm.style.top=(H*.41+z*.54)+'px';wm.style.opacity=1-p(t,EX-.05,.3);
for(var i=0;i<lt.length;i++){lt[i].style.transform='translateY('+(110*(1-out(p(t,1.55+i*.09,.7))))+'%)'}
sub.style.opacity=p(t,1.9,.5);
cu.style.opacity=1-p(t,EX+.92,.28);
if(t>EX+.15){open()}
}
var t0=0,skip=0;
function run(ts){if(done){return}if(!t0){t0=ts}var t=(ts-t0)/1000+skip;if(t>=END){end();return}frame(t);requestAnimationFrame(run)}
// un clic, une touche ou un defilement passe directement a la suite
function go(){if(t0){var t=(performance.now()-t0)/1000+skip;if(t<EX){skip+=EX-t}}}
['pointerdown','keydown','wheel','touchmove'].forEach(function(e){window.addEventListener(e,go,{passive:true,once:true})});
if(d.hidden){end();return}
var f0=d.fonts&&d.fonts.ready?Promise.race([d.fonts.ready,new Promise(function(r){setTimeout(r,600)})]):Promise.resolve();
f0.then(function(){frame(0);requestAnimationFrame(run)});
})();

/* Logo vivant : un petit geste au survol et au toucher */
(function(){
var a=document.querySelector('.hdr .logo'),v=a&&a.querySelector('.lgv');if(!v){return}
var tm=0,touch=false;
function play(){if(tm){return}v.classList.add('go');tm=setTimeout(function(){v.classList.remove('go');tm=0},1100)}
a.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){play()}});
a.addEventListener('focus',play);
a.addEventListener('pointerdown',function(e){touch=e.pointerType!=='mouse';play()});
// au doigt, le geste se joue avant de changer de page ; sur l'accueil, on remonte en haut
a.addEventListener('click',function(e){
if(e.ctrlKey||e.metaKey||e.shiftKey||e.button){return}
var home=a.pathname.replace(/\/$/,'')===location.pathname.replace(/\/$/,'');
if(home){e.preventDefault();play();window.scrollTo({top:0,behavior:'smooth'});return}
if(touch){e.preventDefault();var u=a.href;setTimeout(function(){location.href=u},560)}
});
})();
