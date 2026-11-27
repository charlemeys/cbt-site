const fs=require('fs');const path=require('path');
const U='https://images.unsplash.com/photo-';
const RAW='https://raw.githubusercontent.com/charlemeys/cbt-site/main/';
const S=' | Cameroon Business and Trade';
const P=[
['index','Cameroon Business and Trade | Négoce de cacao et de café','Cameroon Business and Trade (C.B.T) achète, négocie et exporte le cacao et le café du Cameroun vers toutes les destinations du monde.'],
['a-propos','À propos'+S,'C.B.T, société anonyme camerounaise de négoce de cacao et de café, basée à Bafang.'],
['durabilite','Durabilité'+S,'Producteurs, nature, traçabilité : l’approche de C.B.T pour un négoce responsable.'],
['produits-services','Produits et services'+S,'Cacao, café et services d’import-export proposés par C.B.T.'],
['cacao','Cacao'+S,'Fèves de cacao du Cameroun, fermentées, séchées et conditionnées pour l’export.'],
['cafe','Café'+S,'Café vert Arabica et Robusta du Cameroun, usiné et préparé pour l’export.'],
['import-export','Import-export'+S,'Sourcing, contrôle qualité, documentation et logistique d’exportation.'],
['actualites','Actualités et analyses'+S,'Actualités de C.B.T et analyses des filières cacao et café.'],
['analyse-rdue','Règlement européen sur la déforestation'+S,'Ce que le règlement européen sur la déforestation change pour le cacao et le café.'],
['analyse-arabica-robusta','Arabica et Robusta'+S,'Deux cafés, deux terroirs, deux marchés.'],
['analyse-fermentation','Fermentation du cacao'+S,'Pourquoi la fermentation et le séchage font la qualité du cacao.'],
['actualite-lancement-site','C.B.T lance son site internet'+S,'C.B.T met en ligne son site internet.'],
['ressources','Centre de ressources'+S,'Glossaire du négoce, documents d’exportation et réponses aux questions fréquentes.'],
['carrieres','Carrières'+S,'Rejoindre C.B.T : nos métiers et candidature spontanée.'],
['contact','Contact'+S,'Contactez C.B.T à Bafang, Cameroun.'],
['mentions-legales','Mentions légales'+S,'Mentions légales du site de Cameroon Business and Trade.']
];
// Photos CBT deja recadrees et ameliorees, stockees dans le depot GitHub
const J=['site','entrepot','cacao-stock','camion','equipe','jute','stock','mur-sacs','vue-site','cour','labo-echantillons','camion-conteneur','sacs-jute','chargement','vrac','cariste','labo','coupe','empotage','cafe-sacs','manutention','recolte','cabosse-ouverte','feves','cabosses-rouges'];
// Remplacements : 'page|photo Unsplash' -> [cle CBT, texte alternatif]
const M={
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
const G="<section><div class='w'><div class='hd rv'><span class='kick'>En images</span><h2>Le cacao, de la cabosse à la fève.</h2></div><div class='vals v4'><div class='pic tall rv'><img loading='lazy' src='/img/recolte.jpg' alt='Producteurs récoltant les cabosses de cacao'></div><div class='pic tall rv'><img loading='lazy' src='/img/cabosses-rouges.jpg' alt='Cabosses rouges sur le tronc'></div><div class='pic tall rv'><img loading='lazy' src='/img/cabosse-ouverte.jpg' alt='Cabosse ouverte et fèves de cacao'></div><div class='pic tall rv'><img loading='lazy' src='/img/feves.jpg' alt='Fèves de cacao séchées'></div></div></div></section>";
const BAND="<div class='band'>";
function img(h,slug){return h.split('[[').map(function(c,i){if(!i)return c;var k=c.indexOf(']]');var a=c.slice(0,k).split('|');var rest=c.slice(k+2);var m=M[slug+'|'+a[0]];if(!m){return U+a[0]+'?auto=format&amp;fit=crop&amp;w='+a[1]+'&amp;q=72'+rest}var q=String.fromCharCode(39);var s=rest.indexOf('alt='+q);if(s>=0&&s<14){var e=rest.indexOf(q,s+5);rest=rest.slice(0,s+5)+m[1]+rest.slice(e)}return '/img/'+m[0]+'.jpg'+rest}).join('')}
async function photos(dir){
fs.mkdirSync(dir,{recursive:true});
for(const k of J){
let buf;
if(process.env.CBT_LOCAL){buf=fs.readFileSync(path.join(process.env.CBT_LOCAL,k+'.jpg'))}
else{const r=await fetch(RAW+k+'.jpg');if(!r.ok){throw new Error('Photo introuvable : '+k+' ('+r.status+')')}buf=Buffer.from(await r.arrayBuffer())}
if(buf.length<20000){throw new Error('Photo trop petite : '+k)}
fs.writeFileSync(path.join(dir,k+'.jpg'),buf);
}
for(const f of ['logo.png','favicon.png']){if(process.env.CBT_LOCAL){fs.copyFileSync(path.join(process.env.CBT_LOCAL,f),path.join('public',f))}else{const r=await fetch(RAW+f);if(!r.ok){throw new Error('Fichier introuvable : '+f)}fs.writeFileSync(path.join('public',f),Buffer.from(await r.arrayBuffer()))}}
console.log('Photos : '+J.length);
}
async function main(){
fs.mkdirSync('public',{recursive:true});
await photos(path.join('public','img'));
if(process.argv[2]==='--img-only'){return}
const L=fs.readFileSync('layout.html','utf8');
for(const p of P){
const b=fs.readFileSync(path.join('pages',p[0]+'.html'),'utf8');
let o=L.split('{{title}}').join(p[1]).split('{{desc}}').join(p[2]).split('{{body}}').join(b);
if(p[0]==='cacao'){if(o.indexOf(BAND)<0){throw new Error('Repere galerie introuvable')}o=o.split(BAND).join(G+BAND)}
o=o.split('Photos : Unsplash').join('Photos : CBT et Unsplash');
o=o.split('Les photographies proviennent de la banque d’images Unsplash et sont utilisées selon sa licence.').join('Les photographies proviennent de C.B.T et de la banque d’images Unsplash.');
fs.writeFileSync(path.join('public',p[0]+'.html'),img(o,p[0]));
}
for(const f of ['styles.css','anim.css','script.js']){fs.copyFileSync(f,path.join('public',f))}
console.log('Pages : '+P.length);
}
main().catch(function(e){console.error(e);process.exit(1)});
