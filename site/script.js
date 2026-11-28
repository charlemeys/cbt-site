(function(){
var d=document,de=d.documentElement;
var rm=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
var intro=de.classList.contains('intro');
var h=d.getElementById('hdr'),pg=d.getElementById('prog'),b=d.getElementById('burger'),n=d.getElementById('nav'),last=0;
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Fermer':'Menu';if(o){h.classList.add('s')}else{onS()}});
var p=location.pathname;if(p.length>1&&p.slice(-1)==='/'){p=p.slice(0,-1)}
var k=p.slice(1);
if(k==='cacao'||k==='cafe'||k==='import-export'){k='produits-services'}
if(k.indexOf('analyse-')===0||k.indexOf('actualite-')===0){k='actualites'}
if(k==='mentions-legales'){k='a-propos'}
n.querySelectorAll('.nl').forEach(function(a){if(a.getAttribute('data-k')===k){a.classList.add('on')}});
function split(el){if(el.children.length){return}var ws=el.textContent.split(' ');el.textContent='';var j=0;ws.forEach(function(w){if(!w){return}var o=d.createElement('span');o.className='wd';var s=d.createElement('span');s.className='wi';s.style.setProperty('--i',j);j++;s.textContent=w;o.appendChild(s);el.appendChild(o);el.appendChild(d.createTextNode(' '))});el.classList.add('sp')}
if(!rm){d.querySelectorAll('main h1,main h2').forEach(split)}
d.querySelectorAll('.st,.fig,details').forEach(function(e){e.classList.add('rv')});
d.querySelectorAll('.cards,.vals,.steps,.stats .w,.gl,.mos,.figs,.loclist').forEach(function(g){Array.prototype.forEach.call(g.children,function(c,i){c.style.setProperty('--sd',((i%4)*120)+'ms')})});
function count(el){var tx=el.textContent,i=0,num='';while(i<tx.length){var ch=tx.charAt(i),cc=tx.charCodeAt(i);if(ch>='0'&&ch<='9'){num+=ch}else if(ch!==' '&&cc!==160&&cc!==8239){break}i++}if(!num||rm){return}var end=parseInt(num,10),suf=tx.slice(i),t0=0,grp=tx.slice(0,i).trim().length>num.length;function fr(ts){if(!t0){t0=ts}var q=Math.min((ts-t0)/1900,1);var e=1-Math.pow(1-q,4);var v=Math.round(end*e);el.textContent=(grp?v.toLocaleString('fr-FR'):String(v))+(suf?' '+suf:'');if(q<1){requestAnimationFrame(fr)}}requestAnimationFrame(fr)}
function show(t){t.classList.add('in');if(t.classList.contains('st')||t.classList.contains('fig')){count(t.querySelector('b'))}if(t.classList.contains('rv')){setTimeout(function(){t.classList.remove('rv','in');t.classList.add('sn')},2400)}}
var pend=Array.prototype.slice.call(d.querySelectorAll('.rv,main section .sp,.band .sp'));
function chk(){if(!pend.length){return}var lim=window.innerHeight*0.94;pend=pend.filter(function(e){if(e.getBoundingClientRect().top<lim){show(e);return false}return true})}
setTimeout(function(){d.querySelectorAll('.hero h1,.ph h1').forEach(function(e){e.classList.add('in')})},intro?1500:120);
var par=d.querySelectorAll('.hero>img,.ph>img,.band>img');
function onS(){var y=window.scrollY||0,vh=window.innerHeight;h.classList.toggle('s',y>40||n.classList.contains('open'));if(!n.classList.contains('open')){h.classList.toggle('hide',y>last&&y>500)}last=y;var mx=de.scrollHeight-vh;if(pg){pg.style.transform='scaleX('+(mx>0?Math.min(y/mx,1):0)+')'}if(!rm){for(var i=0;i<par.length;i++){var im=par[i],r=im.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>vh){continue}var ra=(r.top+r.height/2-vh/2)/vh;if(ra>1){ra=1}if(ra<-1){ra=-1}im.style.translate='0 '+(ra*-0.12*r.height).toFixed(1)+'px'}}}
window.addEventListener('scroll',function(){onS();chk()},{passive:true});
window.addEventListener('resize',function(){onS();chk()});
window.addEventListener('load',chk);
onS();chk();
var iv=setInterval(function(){chk();if(!pend.length){clearInterval(iv)}},400);
if(!rm&&window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
var c=d.createElement('div');c.className='cur';c.setAttribute('aria-hidden','true');d.body.appendChild(c);var cx=0,cy=0,tx=0,ty=0;
d.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;c.classList.add('on');var t=e.target&&e.target.closest?e.target.closest('a,button,summary'):null;c.classList.toggle('big',!!t)});
d.addEventListener('mouseleave',function(){c.classList.remove('on')});
(function loop(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;c.style.transform='translate('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px)';requestAnimationFrame(loop)})();
d.querySelectorAll('.val,.card').forEach(function(el){el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect();var px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;el.style.setProperty('--mx',(px*100).toFixed(1)+'%');el.style.setProperty('--my',(py*100).toFixed(1)+'%');el.style.setProperty('--ry',((px-.5)*7).toFixed(2)+'deg');el.style.setProperty('--rx',((.5-py)*7).toFixed(2)+'deg')})});
}
var fl=d.querySelectorAll('.flt');
if(fl.length){var cs=d.querySelectorAll('#pubs .card'),np=d.getElementById('nopub');fl.forEach(function(bt){bt.addEventListener('click',function(){fl.forEach(function(x){x.classList.remove('on')});bt.classList.add('on');var f=bt.getAttribute('data-f'),nb=0;cs.forEach(function(c){var ok=f==='*'||(' '+c.getAttribute('data-t')+' ').indexOf(' '+f+' ')>=0;c.hidden=!ok;if(ok){nb++}});if(np){np.hidden=nb>0}})})}
var nl=String.fromCharCode(10);
d.querySelectorAll('form[data-subject]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var m=f.querySelector('.fm');if(!f.checkValidity()){m.textContent='Remplissez les champs obligatoires avec un e-mail valide.';return}var fd=new FormData(f);var t='';fd.forEach(function(v,key){t+=key+' : '+v+nl});m.textContent='Votre messagerie va s’ouvrir pour envoyer le message.';location.href='mailto:contact@cbt-cameroun.com?subject='+encodeURIComponent(f.getAttribute('data-subject'))+'&body='+encodeURIComponent(t)})});
var st=d.querySelector('.story');if(st){(function(){var vs=st.querySelectorAll('video'),bs=st.querySelectorAll('.beat'),br=st.querySelectorAll('.sbar i'),sg=st.querySelector('.stage'),tg=st.querySelector('.stog'),cap=st.querySelector('.bcap'),cur=0,off=false,vis=false;var lite=rm||!!(navigator.connection&&navigator.connection.saveData);function bar(){for(var k=0;k<br.length;k++){var v=vs[k],pc=k<cur?100:(k>cur?0:(v.duration?Math.min(100,v.currentTime/v.duration*100):0));br[k].style.background='linear-gradient(90deg,#fff '+pc+'%,rgba(255,255,255,.34) '+pc+'%)'}}function mark(){for(var k=0;k<vs.length;k++){vs[k].classList.toggle('on',k===cur);bs[k].classList.toggle('on',k===cur);if(k!==cur){vs[k].pause()}}if(cap){cap.textContent=bs[cur].querySelector('.bp').textContent}bar()}function run(){var v=vs[cur];if(off||lite||!vis){v.pause();return}if(!v.getAttribute('src')){v.src=v.getAttribute('data-src')}if(v.paused){var pr=v.play();if(pr&&pr.catch){pr.catch(function(){})}}}function go(k){cur=k;try{vs[k].currentTime=0}catch(e){}mark();run()}function look(){var r=sg.getBoundingClientRect();vis=r.bottom>120&&r.top<window.innerHeight-120;run()}for(var i=0;i<vs.length;i++){(function(k){vs[k].addEventListener('timeupdate',function(){if(k===cur){bar()}});vs[k].addEventListener('ended',function(){if(k===cur){go((k+1)%vs.length)}});bs[k].addEventListener('click',function(){lite=false;off=false;sg.classList.remove('paused');go(k)})})(i)}tg.addEventListener('click',function(){if(lite){lite=false;off=false}else{off=!off}sg.classList.toggle('paused',off);run()});sg.classList.toggle('paused',lite);mark();look();window.addEventListener('scroll',look,{passive:true});window.addEventListener('resize',look);setInterval(look,500);})()}
})();
