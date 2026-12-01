// Gera os PNG do ícone (PWA, iPhone e app) a partir de main/icones/icone.svg.
// node ferramentas/gera_icones.cjs   (usa o Playwright instalado globalmente)
const {chromium}=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'),D=__dirname+'/../main/icones/',svg=fs.readFileSync(D+'icone.svg','utf8');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 for(const n of [1024,512,192,180]){
  const p=await b.newPage({viewport:{width:n,height:n}});
  await p.setContent(`<style>*{margin:0}svg{display:block;width:${n}px;height:${n}px}</style>`+svg);
  await p.screenshot({path:D+'icone-'+n+'.png',omitBackground:false});
 }
 await b.close();
})();
