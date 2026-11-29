// node hacer.js → portadas/<n>.jpg (portada de destacada) e historias/<n>.jpg (historia de presentación), 1080x1920
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const G=JSON.parse(fs.readFileSync(__dirname+'/giros.json'));const b=await chromium.launch();
 const p=await b.newPage({viewport:{width:1080,height:1920}});
 for(const d of ['portadas','historias']) fs.mkdirSync(__dirname+'/'+d,{recursive:true});
 for(const [i,[id,nom,e,c1,c2,txt,cl]] of G.entries()){const n=String(i+1).padStart(2,'0')+'-'+id;
  let q=new URLSearchParams({e,c1,c2});await p.goto('file://'+__dirname+'/portada.html?'+q);await p.waitForTimeout(150);
  await p.screenshot({path:`${__dirname}/portadas/${n}.jpg`,type:'jpeg',quality:95});
  const t=txt.replace(/^(\S+)/,'<span>$1</span>');
  q=new URLSearchParams({e,c1,c2,t,cl});await p.goto('file://'+__dirname+'/historia.html?'+q);await p.waitForTimeout(150);
  await p.screenshot({path:`${__dirname}/historias/${n}.jpg`,type:'jpeg',quality:92});}
 await b.close();})();
