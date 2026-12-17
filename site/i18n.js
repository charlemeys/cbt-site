// Version anglaise du site.
// Chaque page francaise est decoupee en segments de texte ; chaque segment est
// remplace par sa traduction, lue dans en.json (cle = texte francais exact).
// Un segment sans traduction reste en francais et est signale a la construction.
const VOID=new Set(['img','br','input','meta','link','hr','source','wbr']);
const INLINE=new Set(['a','b','strong','em','i','span','br','small','sup','sub','abbr','u']);
const ATTR=['alt','title','aria-label','placeholder','data-subject','data-ok'];
const FIELD=new Set(['input','select','textarea']);
// Adresse francaise -> adresse anglaise (sous /en/)
const SLUG={
'index':'',
'a-propos':'about',
'durabilite':'sustainability',
'produits-services':'products-services',
'cacao':'cocoa',
'cafe':'coffee',
'import-export':'import-export',
'demande-offre':'request-a-quote',
'vendre-votre-recolte':'sell-your-crop',
'actualites':'news',
'analyse-rdue':'eu-deforestation-regulation',
'analyse-arabica-robusta':'arabica-robusta',
'analyse-fermentation':'cocoa-fermentation',
'actualite-lancement-site':'cbt-launches-website',
'ressources':'resources',
'carrieres':'careers',
'contact':'contact',
'mentions-legales':'legal-notice',
'politique-de-confidentialite':'privacy-policy',
'politique-qualite':'quality-policy',
'espace-employes':'staff'
};
function frUrl(slug){return slug==='index'?'/':'/'+slug}
function enUrl(slug){return SLUG[slug]?'/en/'+SLUG[slug]:'/en'}

function parse(html){
const keep=[];
html=html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,function(m){keep.push(m);return '<x-raw n="'+(keep.length-1)+'">'});
const root={tag:'#root',open:'',close:'',kids:[]};const stack=[root];
const re=/<!--[\s\S]*?-->|<![^>]*>|<\/?[a-zA-Z][^>]*>|[^<]+|</g;let m;
while((m=re.exec(html))){
const t=m[0],top=stack[stack.length-1];
if(t.charAt(0)!=='<'||t==='<'){top.kids.push({text:t});continue}
if(t.slice(0,2)==='<!'){top.kids.push({raw:t});continue}
if(t.slice(0,2)==='</'){
const name=t.slice(2,-1).trim().toLowerCase();
for(let i=stack.length-1;i>0;i--){if(stack[i].tag===name){stack[i].close=t;stack.length=i;break}}
continue}
const name=/^<([a-zA-Z0-9-]+)/.exec(t)[1].toLowerCase();
if(name==='x-raw'){top.kids.push({raw:keep[+/n="(\d+)"/.exec(t)[1]]});continue}
const node={tag:name,open:t,close:'',kids:[]};top.kids.push(node);
if(!VOID.has(name)&&t.slice(-2)!=='/>'){stack.push(node)}
}
return root}
function ser(n){if(n.text!==undefined){return n.text}if(n.raw!==undefined){return n.raw}return n.open+n.kids.map(ser).join('')+n.close}
function letters(s){return /[A-Za-zÀ-ɏ]/.test(s.replace(/&[a-z#0-9]+;/gi,''))}
function inl(n){return n.text!==undefined||(n.tag!==undefined&&INLINE.has(n.tag)&&n.kids.every(inl))}
function core(s,t){const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s);if(!m[2]||!letters(m[2])||/^\{\{\w+\}\}$/.test(m[2])){return s}return m[1]+t(m[2])+m[3]}
function attrs(open,tag,t){
let list=ATTR;
if(FIELD.has(tag)){list=ATTR.concat(['name'])}
if(tag==='meta'&&/name='description'/.test(open)){list=['content']}
return open.replace(/\s([a-z-]+)='([^']*)'/g,function(all,k,v){if(list.indexOf(k)<0||!letters(v)){return all}return ' '+k+"='"+t(v).replace(/'/g,'&#39;')+"'"})}
function walk(n,t){
if(n.raw!==undefined){return}
if(n.text!==undefined){n.text=core(n.text,t);return}
if(n.open){n.open=attrs(n.open,n.tag,t)}
const kids=n.kids;
const direct=kids.some(function(k){return k.text!==undefined&&letters(k.text)});
const hasEl=kids.some(function(k){return k.tag!==undefined});
if(direct&&hasEl&&kids.every(inl)){n.kids=[{raw:core(kids.map(ser).join(''),t)}];return}
kids.forEach(function(k){walk(k,t)})}

// Liste des segments d'une page (dans l'ordre d'apparition)
function segments(html){const out=[];const r=parse(html);walk(r,function(s){out.push(s);return s});return out}
// Page traduite ; les segments sans traduction sont ajoutes a "missing"
function translate(html,dict,missing){
const r=parse(html);
walk(r,function(s){if(Object.prototype.hasOwnProperty.call(dict,s)){return dict[s]}missing.add(s);return s});
return ser(r)}
// Liens internes vers les pages anglaises
function links(html){return html.replace(/href='\/([a-z0-9-]*)(#[^']*)?'/g,function(all,slug,hash){const k=slug||'index';if(!Object.prototype.hasOwnProperty.call(SLUG,k)){return all}return "href='"+enUrl(k)+(hash||'')+"'"})}
// Typographie francaise : espace insecable avant : ; ? ! % » et apres «
function typo(html){const r=parse(html);(function go(n){if(n.text!==undefined){n.text=n.text.replace(/ ([:;?!%»])/g,'\u00A0$1').replace(/« /g,'«\u00A0');return}if(n.kids){n.kids.forEach(go)}})(r);return ser(r)}
module.exports={typo:typo,SLUG:SLUG,frUrl:frUrl,enUrl:enUrl,segments:segments,translate:translate,links:links};
