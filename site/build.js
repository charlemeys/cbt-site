// Chargeur : recupere le depot GitHub a la revision indiquee dans ref.txt,
// superpose le dossier site/ aux fichiers du deploiement, puis lance la construction.
const fs=require('fs');const path=require('path');const cp=require('child_process');
const ref=fs.readFileSync('ref.txt','utf8').trim();
(async function(){
const r=await fetch('https://codeload.github.com/charlemeys/cbt-site/tar.gz/'+ref);
if(!r.ok){throw new Error('Depot introuvable ('+r.status+') pour '+ref)}
fs.writeFileSync('repo.tgz',Buffer.from(await r.arrayBuffer()));
fs.mkdirSync('repo',{recursive:true});
cp.execSync('tar -xzf repo.tgz -C repo --strip-components=1');
function copy(src,dst){for(const e of fs.readdirSync(src,{withFileTypes:true})){const s=path.join(src,e.name),d=path.join(dst,e.name);if(e.isDirectory()){fs.mkdirSync(d,{recursive:true});copy(s,d)}else if(e.name!=='build.js'){fs.copyFileSync(s,d)}}}
if(fs.existsSync(path.join('repo','site'))){copy(path.join('repo','site'),'.')}
process.env.CBT_LOCAL=path.resolve('repo');
console.log('Depot : '+ref);
require('./build-main.js');
})().catch(function(e){console.error(e);process.exit(1)});
