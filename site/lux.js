/* Refonte : scenes animees au defilement. Rien ici n'est necessaire pour lire le site. */
(function(){
var d=document,de=d.documentElement,W=window;
var EN=de.lang==='en';function T(f,e){return EN?e:f}
function mq(q){return !!(W.matchMedia&&W.matchMedia(q).matches)}
function $(s,r){return (r||d).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}
function cl(v,a,b){return v<a?a:v>b?b:v}
function ez(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}

// images du grand menu
var MI={'a-propos':'bureau-cbt','durabilite':'cacao-1','produits-services':'cafe-2','ressources':'labo-echantillons'};
$$('.hdr .ni').forEach(function(n){var a=$('.nl',n),p=$('.dd',n),k=a&&MI[a.getAttribute('data-k')];if(!p||!k){return}
var b=d.createElement('div');b.className='ddi';b.setAttribute('aria-hidden','true');p.appendChild(b);
function load(){if(!b.firstChild){var i=new Image();i.alt='';i.src='/img/'+k+'.jpg';b.appendChild(i)}}
n.addEventListener('pointerenter',load);n.addEventListener('focusin',load)});

if(mq('(prefers-reduced-motion: reduce)')||!('IntersectionObserver' in W)){return}
de.classList.add('lux');
var fine=mq('(hover:hover) and (pointer:fine)');

// defilement avec inertie (ordinateur)
var lenis=null;
if(fine&&W.Lenis){try{lenis=new W.Lenis({lerp:.095,anchors:{offset:-100},autoRaf:true})}catch(e){lenis=null}}

// titre du hero : ligne par ligne
(function(){var h=$('.hero h1.sp,.ph h1.sp');if(!h){return}var y=null,l=-1;$$('.wd',h).forEach(function(w){if(w.offsetTop!==y){y=w.offsetTop;l++}w.firstChild.style.setProperty('--ln',l)})})();

// texte qui s'eclaire
var lit=$('.lit'),lw=[];
if(lit){var ws=lit.textContent.split(' ');lit.textContent='';ws.forEach(function(w){if(!w){return}var s=d.createElement('span');s.className='lw';s.textContent=w;lit.appendChild(s);lit.appendChild(d.createTextNode(' '));lw.push(s)})}

// chiffres a rouleaux
$$('.odo').forEach(function(b){var t=b.textContent,k=0;b.textContent='';
var sr=d.createElement('span');sr.className='vhd';sr.textContent=t;b.appendChild(sr);
var v=d.createElement('span');v.setAttribute('aria-hidden','true');b.appendChild(v);
t.split('').forEach(function(c){if(c<'0'||c>'9'){v.appendChild(d.createTextNode(c));return}
var o=d.createElement('span');o.className='od';var i=d.createElement('i');i.style.setProperty('--n',10+(+c));i.style.setProperty('--dl',(k++*.12)+'s');
for(var n=0;n<=10+(+c);n++){var s=d.createElement('span');s.textContent=n%10;i.appendChild(s)}
o.appendChild(i);v.appendChild(o)})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('go');io.unobserve(e.target)}})},{threshold:.35});
$$('.nr').forEach(function(n){io.observe(n)});

// elements des scenes
var hx=$('.hx'),hero=hx&&$('.hero',hx),hw=hero&&$('.w',hero),hs=hero?$$('.hpl,.scroll',hero):[];
var pars=$$('[data-par]');
var voy=$('.voy'),vi=voy?$$('.vi',voy):[],vt=voy?$$('.vt li',voy):[],vb=voy?$$('.vbar i',voy):[],sv=voy&&$('.vsvg',voy);
var mr=sv&&$('.mr',sv),ms=sv&&$('.ms',sv),mt=sv&&$('.mt',sv),mf=sv?$$('.mf',sv):[],Lr=mr?mr.getTotalLength():0,Ls=ms?ms.getTotalLength():0,cur=-1;
var hz=$('.hz'),hst=hz&&$('.hst',hz),htr=hz&&$('.htr',hz),hp=hz?$$('.pic',hz):[],hd=0,pin=false;
var bx=$('.bx .band'),foot=$('footer');
// poids de chaque etape : la livraison dure plus longtemps, la route s'y dessine
var WT=[1,1,1,1,1.7],SUM=WT.reduce(function(a,b){return a+b},0);

function size(){
pin=!!hz&&fine&&W.innerWidth>960;
if(hz){hz.classList.toggle('pin',pin);
if(pin){hd=Math.max(0,htr.scrollWidth-W.innerWidth);hz.style.height=(hd+W.innerHeight)+'px'}else{hz.style.height='';htr.style.transform=''}}
de.classList.toggle('fr',!!foot&&W.innerWidth>960&&foot.offsetHeight<W.innerHeight*.9);
draw()}

function draw(){
var vh=W.innerHeight,vw=W.innerWidth,r,p,i;
if(hx){r=hx.getBoundingClientRect();if(r.bottom>-50){
p=cl(-r.top/Math.max(1,r.height-hero.offsetHeight),0,1);var q=1-Math.pow(1-p,2),mx=vw>960?.09:.05;
hero.style.clipPath=p>0?'inset('+(q*vh*.12).toFixed(1)+'px '+(q*vw*mx).toFixed(1)+'px '+(q*vh*.08).toFixed(1)+'px round '+(q*18).toFixed(1)+'px)':'';
hw.style.transform='translateY('+(-p*90).toFixed(1)+'px)';hw.style.opacity=cl(1-p*1.7,0,1);
hw.style.visibility=p>.62?'hidden':'';
hs.forEach(function(x){x.style.opacity=cl(1-p*4,0,1);x.style.visibility=p>.3?'hidden':''})}}
if(lit){r=lit.getBoundingClientRect();if(r.top<vh&&r.bottom>-vh){p=cl((vh*.82-r.top)/(r.height+vh*.34),0,1);var n=Math.round(p*lw.length);for(i=0;i<lw.length;i++){lw[i].classList.toggle('on',i<n)}}}
pars.forEach(function(e){var b=e.getBoundingClientRect();if(b.bottom<0||b.top>vh){return}var k=cl((b.top+b.height/2-vh/2)/vh,-1,1),t='translateY('+(-(b.height*.09)+k*b.height*-.09).toFixed(1)+'px)';e.firstElementChild.style.transform=t;e.style.setProperty('--py',t)});
if(voy){r=voy.getBoundingClientRect();if(r.top<vh&&r.bottom>0){
p=cl(-r.top/Math.max(1,r.height-vh),0,1)*SUM;var a=0,s=0,f=0;
for(i=0;i<WT.length;i++){if(p>=a){s=i;f=cl((p-a)/WT[i],0,1)}a+=WT[i]}
a=0;
for(i=0;i<vi.length;i++){
// chaque photo se devoile de bas en haut juste avant son etape
var g=i===0?1:ez(cl((p-(a-.42))/.42,0,1)),z=cl((p-(a-.42))/(WT[i]+.6),0,1);
vi[i].style.clipPath=i===0?'':'inset('+((1-g)*100).toFixed(2)+'% 0 0 0)';
vi[i].style.visibility=(g<=0||(i<vi.length-1&&p>a+WT[i]+.02))?'hidden':'';
vi[i].firstElementChild.style.transform='scale('+(1.16-z*.13).toFixed(4)+')';
vb[i].style.setProperty('--f',(cl((p-a)/WT[i],0,1)*100).toFixed(1)+'%');a+=WT[i]}
var st=s<WT.length-1&&f>.8?s+1:s;
if(st!==cur){cur=st;vt.forEach(function(l,k){l.classList.toggle('on',k===st);l.classList.toggle('nx',k>st)})}
if(sv){var c=cl(p/.8,0,1);mf.forEach(function(x,k){x.style.setProperty('--o',1-cl(c*1.6-k*.2,0,1))});
var ro=cl((p-3.75)/1.05,0,1),se=cl((p-4.85)/.6,0,1),pt;ro=ro<.5?2*ro*ro:1-Math.pow(-2*ro+2,2)/2;
mr.style.setProperty('--o',1-ro);ms.style.setProperty('--o',cl(se*4,0,1));
pt=se>0?ms.getPointAtLength(Ls*se*.82):mr.getPointAtLength(Lr*ro);
mt.setAttribute('cx',pt.x);mt.setAttribute('cy',pt.y);
sv.classList.toggle('far',ro>.5);sv.classList.toggle('sea',se>.1)}}}
if(pin){r=hz.getBoundingClientRect();if(r.top<vh&&r.bottom>0){p=cl(-r.top,0,hd);htr.style.transform='translate3d('+(-p).toFixed(1)+'px,0,0)';
hp.forEach(function(e){var b=e.getBoundingClientRect(),k=cl((b.left+b.width/2)/vw,-.2,1.2);e.style.setProperty('--gx',(-k*13.8/1.16).toFixed(2)+'%')})}}
if(bx){r=bx.parentNode.getBoundingClientRect();if(r.top<vh&&r.bottom>0){p=ez(cl((vh-r.top)/(vh*.95),0,1));bx.style.clipPath=p<1?'inset('+((1-p)*10).toFixed(2)+'% '+((1-p)*13).toFixed(2)+'% 0 '+((1-p)*13).toFixed(2)+'% round 4px)':''}}
}
var tick=false;function ask(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;draw()})}}
W.addEventListener('scroll',ask,{passive:true});
W.addEventListener('resize',size);W.addEventListener('load',size);
if(d.fonts&&d.fonts.ready){d.fonts.ready.then(size)}
if(W.ResizeObserver&&htr){new ResizeObserver(size).observe(htr)}
size();

if(!fine){return}
// galerie : faire glisser a la souris revient a defiler
if(hz){var on=false,x0=0;htr.addEventListener('pointerdown',function(e){if(!pin||e.button){return}on=true;x0=e.clientX;hz.classList.add('drag');htr.setPointerCapture(e.pointerId)});
htr.addEventListener('pointermove',function(e){if(!on){return}var dx=(x0-e.clientX)*1.5;x0=e.clientX;if(lenis){lenis.scrollTo(lenis.targetScroll+dx,{lerp:.14,programmatic:false})}else{W.scrollBy(0,dx)}});
['pointerup','pointercancel'].forEach(function(n){htr.addEventListener(n,function(){on=false;hz.classList.remove('drag')})})}
// boutons legerement attires par la souris
$$('.hero .btn,.fin .btn,.band .btn').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.2).toFixed(1)+'px '+((e.clientY-r.top-r.height/2)*.3).toFixed(1)+'px'});b.addEventListener('pointerleave',function(){b.animate([{translate:b.style.translate},{translate:'0px 0px'}],{duration:600,easing:'cubic-bezier(.22,1,.36,1)'});b.style.translate=''})});
// mot dans le curseur
var c=$('.cur'),WD={g:T('Glisser','Drag'),v:T('Voir','View')};
if(c){d.addEventListener('mousemove',function(e){var t=e.target&&e.target.closest?e.target.closest('[data-cur]'):null,k=t?t.getAttribute('data-cur'):'';if(k==='g'&&!pin){k=''}c.classList.toggle('lab',!!k);if(k){c.textContent=WD[k]}})}
// photo qui suit la souris sur la liste d'articles
var rs=$$('.row[data-img]');
if(rs.length){var pk=d.createElement('div');pk.className='peek';pk.setAttribute('aria-hidden','true');d.body.appendChild(pk);var im=null,X=0,Y=0,px=0,py=0,run=false;
function lp(){px+=(X-px)*.13;py+=(Y-py)*.13;pk.style.transform='translate('+px.toFixed(1)+'px,'+py.toFixed(1)+'px)';if(pk.classList.contains('on')||Math.abs(X-px)>.5){requestAnimationFrame(lp)}else{run=false}}
rs.forEach(function(a){var i=null;a.addEventListener('pointerenter',function(e){if(!i){i=new Image();i.alt='';i.src=a.getAttribute('data-img');pk.appendChild(i);i.getBoundingClientRect()}if(im&&im!==i){im.classList.remove('on')}im=i;i.classList.add('on');if(!pk.classList.contains('on')){px=X=W.innerWidth*.68+(e.clientX-W.innerWidth/2)*.1;py=Y=e.clientY}pk.classList.add('on');if(!run){run=true;lp()}});
a.addEventListener('pointermove',function(e){X=W.innerWidth*.68+(e.clientX-W.innerWidth/2)*.1;Y=e.clientY});a.addEventListener('pointerleave',function(){pk.classList.remove('on')})})}
})();
