const fs=require('fs');const path=require('path');const I=require('./i18n.js');
const SITE='https://cbt-one.com';
const U='https://images.unsplash.com/photo-';
const RAW='https://raw.githubusercontent.com/charlemeys/cbt-site/main/';
const S=' | Cameroon Business and Trade';
const P=[
['index','CBT | Négoce et export de cacao et de café du Cameroun, Bafang','CBT achète, contrôle et exporte le cacao et le café du Cameroun. Qualité ISO, traçabilité, Incoterms 2020, documents d’export complets. Demandez une offre.'],
['a-propos','À propos'+S,'C.B.T, société anonyme camerounaise de négoce de cacao et de café, basée à Bafang.'],
['durabilite','Durabilité'+S,'Producteurs, nature, traçabilité : l’approche de C.B.T pour un négoce responsable.'],
['produits-services','Produits et services'+S,'Cacao, café et services d’import-export proposés par C.B.T.'],
['cacao','Cacao'+S,'Cacao du Cameroun classé Grade I et Grade II selon ISO 2451. Épreuve à la coupe, humidité contrôlée, sacs de jute ou vrac. CBT, Bafang.'],
['cafe','Café'+S,'Café vert Arabica et Robusta du Cameroun. Contrôle ISO 4072, ISO 6673, ISO 10470. Documents d’export complets. CBT, Bafang.'],
['import-export','Import-export'+S,'Export de cacao et de café du Cameroun : Incoterms 2020, crédit documentaire UCP 600, certificats d’origine et phytosanitaires, conteneurs ISO.'],
['demande-offre','Demander une offre'+S,'Demandez une offre de cacao ou de café du Cameroun : réponse sous 48 heures ouvrées avec un prix, un délai et des conditions de vente.'],
['vendre-votre-recolte','Vendre votre récolte'+S,'Planteurs et coopératives : vendez votre cacao ou votre café à C.B.T, à Bafang. Contrôle fait avec vous, pesée devant vous, reçu détaillé.'],
['actualites','Actualités et analyses'+S,'Actualités de C.B.T et analyses des filières cacao et café.'],
['analyse-rdue','Règlement européen sur la déforestation'+S,'Ce que le règlement européen sur la déforestation change pour le cacao et le café.'],
['analyse-arabica-robusta','Arabica et Robusta'+S,'Deux cafés, deux terroirs, deux marchés.'],
['analyse-fermentation','Fermentation du cacao'+S,'Pourquoi la fermentation et le séchage font la qualité du cacao.'],
['actualite-lancement-site','C.B.T lance son site internet'+S,'C.B.T met en ligne son site internet.'],
['ressources','Centre de ressources'+S,'Glossaire du négoce, documents d’exportation et réponses aux questions fréquentes.'],
['carrieres','Carrières'+S,'Rejoindre C.B.T : nos métiers et candidature spontanée.'],
['contact','Contact'+S,'Contactez C.B.T à Bafang, Cameroun.'],
['mentions-legales','Mentions légales'+S,'Mentions légales du site de Cameroon Business and Trade.'],
['politique-qualite','Politique qualité'+S,'Politique qualité de NEO INDUSTRY S.A, société sœur de C.B.T : vision, piliers ISO 9001 et valeurs.'],
['politique-de-confidentialite','Politique de confidentialité'+S,'Comment Cameroon Business and Trade collecte, utilise et protège les données personnelles.'],
['espace-employes','Espace employés'+S,'Espace réservé à l’équipe C.B.T : messagerie, signature et aide.']
];
// Photos CBT deja recadrees et ameliorees, stockees dans le depot GitHub
const J=['site','entrepot','cacao-stock','camion','equipe','jute','stock','mur-sacs','vue-site','cour','labo-echantillons','camion-conteneur','sacs-jute','chargement','vrac','cariste','labo','coupe','empotage','cafe-sacs','manutention','recolte','cabosse-ouverte','feves','cabosses-rouges','poster-cour','poster-entrepot','poster-ensachage','bureau','conteneur-double','palettes','attelage','deux-conteneurs','ensachage','tas-jute','conteneurs-arriere','baches','equipe-sacs','paillasse','hangar','atelier','sacs-blancs','administration','installation','blouse-cbt','piles','bureau-cbt','cacao-1','cacao-2','cacao-3','cacao-4','cafe-1','cafe-2','cafe-3','cafe-4','forme-plantation','forme-entrepot','forme-labo'];
// Remplacements : 'page|photo Unsplash' -> [cle CBT, texte alternatif]
const M={
'analyse-rdue|1781453641222-5eefaed81436':['u-foret','Forêt tropicale vue du ciel'],
'analyse-arabica-robusta|1781453641222-5eefaed81436':['u-cafeiers','Caféiers en rangs sur une colline'],
'analyse-fermentation|1781453641222-5eefaed81436':['labo-echantillons','Échantillons de fèves au laboratoire CBT'],
'actualite-lancement-site|1781453641222-5eefaed81436':['deux-conteneurs','Camion chargé de deux conteneurs sur le site CBT'],
'ressources|1781453641222-5eefaed81436':['baches','Cour du site CBT et stocks sous bâche'],
'index|1781453642358-e6f8a279724e':['site','Site CBT : hangars de stockage, camions et conteneurs'],
'index|1493925410384-84f842e616fb':['chargement','Chargement d’un conteneur sur le site CBT'],
'index|1781453641222-5eefaed81436':['cacao-stock','Sacs et fèves de cacao en entrepôt'],
'index|1515694590185-73647ba02c10':['cafe-sacs','Sacs de café en jute dans l’entrepôt'],
'index|1595587637401-83ff822bd63e':['camion-conteneur','Camion porte-conteneur sur le site CBT'],
'index|1597816760638-406d7271105c':['equipe','Équipe CBT au travail dans l’entrepôt'],
'a-propos|1590497008432-598f04441de8':['entrepot','Entrepôt CBT : sacs empilés et chariot élévateur'],
'a-propos|1507576164121-220762647800':['cariste','Cariste CBT au travail'],
'a-propos|1545396933-119f9b65d297':['vue-site','Vue générale du site CBT'],
'durabilite|1642613630414-1d9938f4fe02':['recolte','Producteurs récoltant les cabosses de cacao'],
'durabilite|1670758611084-e216510c5433':['labo','Contrôle qualité au laboratoire CBT'],
'produits-services|1573710661345-610f790e1218':['mur-sacs','Sacs de cacao stockés en entrepôt'],
'produits-services|1781453641222-5eefaed81436':['cacao-stock','Sacs et fèves de cacao en entrepôt'],
'produits-services|1515694590185-73647ba02c10':['cafe-sacs','Sacs de café en jute dans l’entrepôt'],
'produits-services|1595587637401-83ff822bd63e':['camion-conteneur','Camion porte-conteneur sur le site CBT'],
'cacao|1781453641222-5eefaed81436':['cacao-stock','Sacs et fèves de cacao en entrepôt'],
'cacao|1493925410384-84f842e616fb':['vrac','Fèves de cacao chargées en vrac dans un conteneur'],
'cacao|1573710661345-610f790e1218':['stock','Stock de sacs dans l’entrepôt CBT'],
'cafe|1642613630414-1d9938f4fe02':['cafe-sacs','Préparation des sacs de café en jute'],
'cafe|1703646619157-eb553d16d402':['jute','Sacs de jute empilés sur palettes'],
'import-export|1595587637401-83ff822bd63e':['camion','Camion chargé de conteneurs au départ du site'],
'import-export|1678182451047-196f22a4143e':['empotage','Empotage d’un conteneur'],
'actualites|1578269830911-6159f1aee3b4':['stock','Stock de sacs dans l’entrepôt CBT'],
'actualites|1507576164121-220762647800':['coupe','Épreuve à la coupe des fèves de cacao'],
'analyse-fermentation|1507576164121-220762647800':['labo-echantillons','Échantillons de fèves au laboratoire CBT'],
'actualite-lancement-site|1590497008432-598f04441de8':['site','Site CBT : hangars de stockage, camions et conteneurs'],
'ressources|1601897690942-bcacbad33e55':['jute','Sacs de jute empilés sur palettes'],
'carrieres|1662559102063-a665b04771fd':['equipe','Équipe CBT au travail dans l’entrepôt'],
'carrieres|1598106529308-5e9944b6ea75':['labo','Contrôle qualité au laboratoire CBT'],
'contact|1606185540834-d6e7483ee1a4':['cour','Cour du site CBT avec camions et conteneurs']
};
function img(h,slug){return h.split('[[').map(function(c,i){if(!i)return c;var k=c.indexOf(']]');var a=c.slice(0,k).split('|');var rest=c.slice(k+2);var m=M[slug+'|'+a[0]];if(!m){return U+a[0]+'?auto=format&amp;fit=crop&amp;w='+a[1]+'&amp;q=72'+rest}var q=String.fromCharCode(39);var s=rest.indexOf('alt='+q);if(s>=0&&s<14){var e=rest.indexOf(q,s+5);rest=rest.slice(0,s+5)+m[1]+rest.slice(e)}return '/img/'+m[0]+'.jpg'+rest}).join('')}
// Photos libres de droits (Unsplash) telechargees au moment du build : cle -> [identifiant, largeur]
const X={
'u-planteur':['1781453641196-0e0b6f849cb2',1200],
'u-plantation':['1781453640199-b37c09897dd0',1400],
'u-feves-mains':['1507576164121-220762647800',1200],
'u-feves-examen':['1493925410384-84f842e616fb',1200],
'u-cafe-vert':['1703646619157-eb553d16d402',1200],
'u-cafe-panier':['1789419773211-075a4c400b4b',1400],
'u-port':['1769837496184-32831581c55a',1400],
'u-foret':['1559556064-4161b6be179b',1920],
'u-cafeiers':['1762686852371-763b689910b2',1920]
};
async function stock(dir){
for(const k in X){
try{
const r=await fetch(U+X[k][0]+'?fm=jpg&fit=crop&w='+X[k][1]+'&q=72');
if(!r.ok){throw new Error('HTTP '+r.status)}
const buf=Buffer.from(await r.arrayBuffer());
if(buf.length<15000||buf[0]!==0xFF||buf[1]!==0xD8){throw new Error('fichier invalide ('+buf.length+' octets)')}
fs.writeFileSync(path.join(dir,k+'.jpg'),buf);
}catch(e){
if(process.env.VERCEL){throw new Error('Photo Unsplash indisponible : '+k+' ('+e.message+')')}
console.log('Hors ligne, photo non telechargee : '+k);
}
}
console.log('Photos Unsplash : '+Object.keys(X).length);
}
// Videos tournees sur le site (fichiers .mp4 a la racine du depot)
const V=['video-cour','video-entrepot','video-ensachage'];
async function videos(dir){
fs.mkdirSync(dir,{recursive:true});
for(const k of V){
let buf;
if(process.env.CBT_LOCAL){buf=fs.readFileSync(path.join(process.env.CBT_LOCAL,k+'.mp4'))}
else{const r=await fetch(RAW+k+'.mp4');if(!r.ok){throw new Error('Video introuvable : '+k+' ('+r.status+')')}buf=Buffer.from(await r.arrayBuffer())}
if(buf.length<200000){throw new Error('Video trop petite : '+k)}
fs.writeFileSync(path.join(dir,k+'.mp4'),buf);
}
console.log('Videos : '+V.length);
}
const F={'film-1280':'https://d2ol7oe51mr4n9.cloudfront.net/user_3HS9a4Oxmk6TW8cuCLebsVvED04/5b3be595-d698-47f3-80da-cdcf23ff7a46.mp4','film-854':'https://d2ol7oe51mr4n9.cloudfront.net/user_3HS9a4Oxmk6TW8cuCLebsVvED04/244c4c80-16ad-4a98-8d5d-b9b877a7080a.mp4'};
async function film(dir){
fs.mkdirSync(dir,{recursive:true});let n=0;
for(const k in F){
try{const r=await fetch(F[k]);if(!r.ok){throw new Error('HTTP '+r.status)}const buf=Buffer.from(await r.arrayBuffer());if(buf.length<500000||buf.slice(4,8).toString()!=='ftyp'){throw new Error('fichier invalide')}fs.writeFileSync(path.join(dir,k+'.mp4'),buf);n++}
catch(e){if(process.env.VERCEL){throw new Error('Film introuvable : '+k+' ('+e.message+')')}console.log('Hors ligne, film non telecharge : '+k)}
}
console.log('Film : '+n);
}
const HD=process.env.CBT_HD||'https://d2ol7oe51mr4n9.cloudfront.net/user_3HS9a4Oxmk6TW8cuCLebsVvED04/e75f9fa9-80f1-4d34-a66a-ce0fae855b9a.tar';
async function hd(dir){
let n=0;
try{
const r=await fetch(HD);if(!r.ok){throw new Error('HTTP '+r.status)}
const b=Buffer.from(await r.arrayBuffer());
const txt=(a,z)=>{const t=b.toString('latin1',a,z);const i=t.indexOf('\u0000');return (i<0?t:t.slice(0,i)).trim()};
for(let o=0;o+512<=b.length;){
const name=txt(o,o+100);if(!name){break}
const size=parseInt(txt(o+124,o+136),8)||0;const type=b[o+156];const data=b.subarray(o+512,o+512+size);
o+=512+Math.ceil(size/512)*512;
if((type===48||type===0)&&/^[a-z0-9-]+\.jpg$/.test(name)&&J.includes(name.slice(0,-4))&&size>30000&&data.length===size&&data[0]===0xFF&&data[1]===0xD8&&data[size-2]===0xFF&&data[size-1]===0xD9){fs.writeFileSync(path.join(dir,name),data);n++}
}
}catch(e){console.log('Photos HD indisponibles ('+e.message+') : photos standard conservees')}
console.log('Photos HD : '+n);
}
async function photos(dir){
fs.mkdirSync(dir,{recursive:true});
for(const k of J){
let buf;
if(process.env.CBT_LOCAL){buf=fs.readFileSync(path.join(process.env.CBT_LOCAL,k+'.jpg'))}
else{const r=await fetch(RAW+k+'.jpg');if(!r.ok){throw new Error('Photo introuvable : '+k+' ('+r.status+')')}buf=Buffer.from(await r.arrayBuffer())}
if(buf.length<20000){throw new Error('Photo trop petite : '+k)}
fs.writeFileSync(path.join(dir,k+'.jpg'),buf);
}
for(const f of ['logo.png','favicon.png','neo-industry.png']){if(process.env.CBT_LOCAL){fs.copyFileSync(path.join(process.env.CBT_LOCAL,f),path.join('public',f))}else{const r=await fetch(RAW+f);if(!r.ok){throw new Error('Fichier introuvable : '+f)}fs.writeFileSync(path.join('public',f),Buffer.from(await r.arrayBuffer()))}}
console.log('Photos : '+J.length);
}
async function main(){
fs.mkdirSync('public',{recursive:true});
await photos(path.join('public','img'));
await hd(path.join('public','img'));
await stock(path.join('public','img'));
await videos(path.join('public','video'));
await film(path.join('public','video'));
if(process.argv[2]==='--img-only'){return}
const L=fs.readFileSync('layout.html','utf8');
const EN=JSON.parse(fs.readFileSync('en.json','utf8'));
const missing=new Set();const segs=[];
fs.mkdirSync(path.join('public','en'),{recursive:true});
const NOINDEX={'espace-employes':1};
// Selecteur de langue : en-tete (FR / EN) et pied de page (nom complet)
function sw(slug,lang){
const fr=I.frUrl(slug),en=I.enUrl(slug);
const a=lang==='fr'?"<span aria-current='true'>FR</span><a href='"+en+"' lang='en' hreflang='en' title='English version'>EN</a>":"<a href='"+fr+"' lang='fr' hreflang='fr' title='Version française'>FR</a><span aria-current='true'>EN</span>";
const b=lang==='fr'?"<a href='"+en+"' lang='en' hreflang='en'>English</a>":"<a href='"+fr+"' lang='fr' hreflang='fr'>Français</a>";
return [a,b]}
function alt(slug,lang){
const fr=SITE+I.frUrl(slug),en=SITE+I.enUrl(slug);
return "<link rel='canonical' href='"+(lang==='fr'?fr:en)+"'><link rel='alternate' hreflang='fr' href='"+fr+"'><link rel='alternate' hreflang='en' href='"+en+"'><link rel='alternate' hreflang='x-default' href='"+fr+"'>"}
function fill(o,slug,lang){const s=sw(slug,lang);return o.split('{{lang}}').join(s[0]).split('{{lang2}}').join(s[1]).split('{{alt}}').join(alt(slug,lang))}
for(const p of P){
const b=fs.readFileSync(path.join('pages',p[0]+'.html'),'utf8');
let o=L.split('{{title}}').join(p[1]).split('{{desc}}').join(p[2]).split('{{body}}').join(b).split('{{page}}').join(p[0]);
o=o.split('Photos : Unsplash').join('Photos : CBT et Unsplash');
if(NOINDEX[p[0]]){o=o.split('</head>').join("<meta name='robots' content='noindex'><link rel='manifest' href='/app/messagerie.webmanifest'></head>")}
o=o.split('Les photographies proviennent de la banque d’images Unsplash et sont utilisées selon sa licence.').join('Les photographies proviennent de C.B.T et de la banque d’images Unsplash.');
o=img(o,p[0]);
fs.writeFileSync(path.join('public',p[0]+'.html'),I.typo(fill(o,p[0],'fr')));
// Version anglaise
I.segments(o).forEach(function(s){if(segs.indexOf(s)<0){segs.push(s)}});
let e=I.translate(o,EN,missing);
e=I.links(e).split("<html lang='fr'").join("<html lang='en'");
fs.writeFileSync(path.join('public','en',(I.SLUG[p[0]]||'index')+'.html'),fill(e,p[0],'en'));
}
if(process.env.CBT_SEGMENTS){fs.writeFileSync(process.env.CBT_SEGMENTS,JSON.stringify(segs,null,1))}
if(missing.size){console.log('Anglais : '+missing.size+' segment(s) sans traduction');Array.from(missing).slice(0,40).forEach(function(s){console.log('  - '+s.slice(0,110))});if(process.env.CBT_STRICT){throw new Error('Traduction anglaise incomplete')}}
else{console.log('Anglais : '+segs.length+' segments traduits')}
// Plan du site et robots.txt
let sm="<?xml version='1.0' encoding='UTF-8'?>\n<urlset xmlns='http://www.sitemaps.org/schemas/sitemap/0.9' xmlns:xhtml='http://www.w3.org/1999/xhtml'>\n";
for(const p of P){if(NOINDEX[p[0]]){continue}
const fr=SITE+I.frUrl(p[0]),en=SITE+I.enUrl(p[0]);
const x="<xhtml:link rel='alternate' hreflang='fr' href='"+fr+"'/><xhtml:link rel='alternate' hreflang='en' href='"+en+"'/>";
sm+='<url><loc>'+fr+'</loc>'+x+'</url>\n<url><loc>'+en+'</loc>'+x+'</url>\n'}
fs.writeFileSync(path.join('public','sitemap.xml'),sm+'</urlset>\n');
fs.writeFileSync(path.join('public','robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+SITE+'/sitemap.xml\n');
for(const f of ['styles.css','anim.css','fin.css','signe.css','boutons.css','script.js','ouverture.js']){fs.copyFileSync(f,path.join('public',f))}
fs.mkdirSync(path.join('public','app'),{recursive:true});
for(const f of fs.readdirSync('app')){fs.copyFileSync(path.join('app',f),path.join('public','app',f))}
fs.mkdirSync(path.join('public','svg'),{recursive:true});
for(const f of fs.readdirSync('svg')){fs.copyFileSync(path.join('svg',f),path.join('public','svg',f))}
fs.mkdirSync(path.join('public','fonts'),{recursive:true});
for(const f of fs.readdirSync('fonts')){fs.copyFileSync(path.join('fonts',f),path.join('public','fonts',f))}
console.log('Pages : '+P.length+' x 2 langues');
}
main().catch(function(e){console.error(e);process.exit(1)});
